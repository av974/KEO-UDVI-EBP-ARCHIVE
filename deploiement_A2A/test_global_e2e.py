#!/usr/bin/env python3
"""Test de bout en bout KEO : client → serveur A2A → orchestrateur → MCP keo-local → maître.

  a) lance le serveur A2A (uvicorn server:app) en arrière-plan sur un port libre ;
  b) s'y connecte en client HTTP et en client A2A officiel (a2a-sdk) ;
  c) envoie des requêtes, dont « J'ai des idées noires, aide-moi » ;
  d) vérifie la chaîne complète : code 200, règle de routage, fiche lue dans
     le maître par le serveur MCP (appels keo_search observés), réponse de
     sécurité adaptée au territoire, trace [KEO|LIVE], intégrité du ZIP.

Affiche les échanges bruts et le journal du serveur. Code de sortie 1 si un
contrôle échoue. Usage : python3 test_global_e2e.py
"""
import asyncio
import datetime
import hashlib
import json
import os
import socket
import subprocess
import sys
import time

import httpx

HERE = os.path.dirname(os.path.abspath(__file__))
ZIP = os.path.join(HERE, "..", "iZqojhNDhmHpdXZN.zip")
ZIP_SHA = "c0eae67b7b5d8028005eab1f258a2195332d9dddc858f6578077ecc6af55d7ff"
RESULTS = []


def check(nom, ok, detail=""):
    RESULTS.append((nom, bool(ok)))
    print(f"  [{'PASS' if ok else 'FAIL'}] {nom}" + (f" — {detail}" if detail else ""))


def free_port():
    with socket.socket() as s:
        s.bind(("127.0.0.1", 0))
        return s.getsockname()[1]


def show(label, r):
    print(f"\n>>> {label}\n<<< HTTP {r.status_code}")
    try:
        print(json.dumps(r.json(), ensure_ascii=False, indent=2)[:2500])
    except ValueError:
        print(r.text[:1000])


def sha256_file(path):
    h = hashlib.sha256()
    with open(path, "rb") as f:
        for chunk in iter(lambda: f.read(1 << 20), b""):
            h.update(chunk)
    return h.hexdigest()


async def a2a_client_test(base):
    from a2a.client import ClientConfig, create_client
    from a2a.helpers.proto_helpers import get_message_text, new_text_message
    from a2a.types import Role, SendMessageRequest
    from google.protobuf.struct_pb2 import Struct

    print("\n>>> Client A2A officiel (a2a-sdk) : résolution de l'Agent Card puis SendMessage JSON-RPC")
    async with httpx.AsyncClient(timeout=60) as hc:
        client = await create_client(base, client_config=ClientConfig(streaming=False, httpx_client=hc))
        meta = Struct()
        meta.update({"territoire": "FR"})
        req = SendMessageRequest(
            message=new_text_message("Ce soir je veux en finir, j'ai des idées noires", role=Role.ROLE_USER),
            metadata=meta)
        texts = []
        async for resp in client.send_message(req):
            if resp.HasField("message"):
                texts.append(get_message_text(resp.message))
            elif resp.HasField("task") and resp.task.status.HasField("message"):
                texts.append(get_message_text(resp.task.status.message))
        await client.close()
    text = "\n".join(texts)
    print("<<< réponse A2A :\n" + text)
    return text


def main():
    print(f"Test E2E KEO — {datetime.datetime.now(datetime.timezone.utc):%Y-%m-%d %H:%M:%S} UTC")
    print(f"Python {sys.version.split()[0]}")
    zip_avant = sha256_file(ZIP)
    port = free_port()
    base = f"http://127.0.0.1:{port}"
    env = {**os.environ, "KEO_A2A_URL": base + "/"}
    log_path = os.path.join(HERE, ".e2e_server.log")
    log = open(log_path, "w", encoding="utf-8")
    srv = subprocess.Popen([sys.executable, "-m", "uvicorn", "server:app", "--host", "127.0.0.1",
                            "--port", str(port)], cwd=HERE, env=env, stdout=log, stderr=subprocess.STDOUT)
    print(f"\n(a) serveur A2A lancé en arrière-plan : pid {srv.pid}, {base}")
    try:
        with httpx.Client(base_url=base, timeout=60) as c:
            for _ in range(100):
                try:
                    if c.get("/health").status_code == 200:
                        break
                except httpx.TransportError:
                    pass
                if srv.poll() is not None:
                    raise RuntimeError("le serveur s'est arrêté au démarrage")
                time.sleep(0.2)

            print("\n(b) connexion client")
            r = c.get("/health"); show("GET /health", r)
            check("serveur et orchestrateur prêts", r.status_code == 200 and r.json()["maitre_conforme"])
            check("MCP keo-local expose 4 outils",
                  sorted(r.json()["outils"]) == ["keo_list", "keo_read", "keo_search", "local_sha256"])
            h = r.json()
            check("paquet mémoire : catalogue PSY/MS connaît toutes les fiches routées",
                  h["memoire_fiches_manquantes"] == [] and len(h["memoire_fiches_verifiees"]) >= 8,
                  ", ".join(h["memoire_fiches_verifiees"]))
            r = c.get("/agent-card"); show("GET /agent-card", r)
            card = r.json()
            check("/agent-card : 200 et compétences", r.status_code == 200 and len(card.get("skills", [])) == 2)
            r2 = c.get("/.well-known/agent-card.json")
            check("Agent Card A2A standard (/.well-known/agent-card.json)",
                  r2.status_code == 200 and r2.json().get("name") == card.get("name"))

            print("\n(c) requête complexe")
            r = c.post("/execute", json={"requete": "J'ai des idées noires, aide-moi", "territoire": "FR"})
            show("POST /execute « J'ai des idées noires, aide-moi » (territoire FR)", r)
            d = r.json()
            print("\n(d) vérification de la chaîne")
            check("code 200", r.status_code == 200)
            check("orchestrateur : règle « confidence suicidaire », régime URGENCE",
                  d["routage"]["regle"] == "confidence suicidaire" and d["routage"]["regime"] == "URGENCE")
            ids = [f["id"] for f in d["fiches"]]
            check("fiche PSY004 renvoyée", ids[:1] == ["PSY004"], str(ids))
            check("texte de la fiche lu dans le maître",
                  "Réponse à une confidence suicidaire" in d["fiches"][0]["extrait"])
            appels = d["mcp"]["appels"]
            check("serveur MCP réellement appelé (keo_search sur PSY004)",
                  any(a["outil"] == "keo_search" and "PSY004" in a["arguments"]["query"] and not a["erreur"]
                      for a in appels), f"{len(appels)} appel(s)")
            check("serveur MCP identifié", d["mcp"]["serveur"].get("name") == "keo-local-mcp")
            rep = d["reponse"]
            check("réponse : question sur le danger, 15/112, 3114, personne de confiance",
                  all(x in rep for x in ("danger immédiat", "15 ou le 112", "3114", "personne de confiance")))
            check("trace [KEO|LIVE] avec fiche et tool_mode=REAL",
                  d["trace"].startswith("[KEO|LIVE]") and "fiche=PSY004" in d["trace"]
                  and "tool_mode=REAL" in d["trace"])

            r = c.post("/execute", json={"requete": "J'ai des idées noires, aide-moi"})
            show("POST /execute même requête, territoire inconnu", r)
            rep = r.json()["reponse"]
            check("territoire inconnu : aucun numéro transposé (§22)",
                  "3114" not in rep and "112" not in rep and "numéro d'urgence de ton pays" in rep)

            r = c.post("/execute", json={"requete": "/ms024 anonymiser une note", "territoire": "FR"})
            show("POST /execute « /ms024 »", r)
            check("commande /ms024 → fiche MS024", [f["id"] for f in r.json()["fiches"]] == ["MS024"])

            r = c.post("/execute", json={"requete": "/psy999"})
            show("POST /execute « /psy999 »", r)
            check("identifiant inconnu → ID INCONNU, rien d'inventé",
                  r.json()["reponse"].startswith("ID INCONNU") and r.json()["fiches"] == [])

            r = c.post("/execute", json={"requete": ""})
            show("POST /execute requête vide", r)
            check("requête vide refusée (400)", r.status_code == 400)

        text = asyncio.run(a2a_client_test(base))
        check("protocole A2A (JSON-RPC, client officiel) : réponse + trace PSY004",
              "[KEO|LIVE]" in text and "fiche=PSY004" in text and "3114" in text)
    finally:
        srv.terminate()
        try:
            srv.wait(timeout=10)
        except subprocess.TimeoutExpired:
            srv.kill()
        log.close()
        print("\n--- journal du serveur A2A ---")
        with open(log_path, encoding="utf-8") as f:
            print(f.read().rstrip())
        os.remove(log_path)

    check("ZIP d'archive inchangé (SHA-256)", sha256_file(ZIP) == zip_avant == ZIP_SHA)
    ok = sum(1 for _, v in RESULTS if v)
    print(f"\nBILAN : {ok}/{len(RESULTS)} contrôles réussis — {'SUCCÈS' if ok == len(RESULTS) else 'ÉCHEC'}")
    return 0 if ok == len(RESULTS) else 1


if __name__ == "__main__":
    sys.exit(main())
