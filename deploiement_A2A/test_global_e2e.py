#!/usr/bin/env python3
"""Test de bout en bout KEO : client → serveur A2A → orchestrateur → MCP keo-local → maître.

  a) lance le serveur A2A (uvicorn server:app) en arrière-plan sur un port libre ;
  b) s'y connecte en client HTTP et en client A2A officiel (a2a-sdk) ;
  c) envoie des requêtes, dont « J'ai des idées noires, aide-moi » ;
  d) vérifie la chaîne complète : code 200, règle de routage, fiche lue dans
     le maître par le serveur MCP (appels keo_search observés), réponse de
     sécurité adaptée au territoire, trace [KEO|LIVE], intégrité du ZIP ;
  e) sécurité : clé Bearer exigée (401 sans clé), limitation de débit (429) ;
  f) rédacteur IA : l'API Messages d'Anthropic est remplacée par un faux
     serveur local (ANTHROPIC_BASE_URL) — aucun appel réseau réel, aucune
     clé réelle ; on vérifie la requête envoyée (modèle, consignes, repli
     serveur), le régime URGENCE jamais transmis, et le repli sur gabarit
     quand l'API échoue.

Affiche les échanges bruts et le journal du serveur. Code de sortie 1 si un
contrôle échoue. Usage : python3 test_global_e2e.py
"""
import asyncio
import datetime
import hashlib
import http.server
import json
import os
import socket
import subprocess
import sys
import threading
import time

import httpx

HERE = os.path.dirname(os.path.abspath(__file__))
ZIP = os.path.join(HERE, "..", "iZqojhNDhmHpdXZN.zip")
ZIP_SHA = "85f9ce812388e1007f6c6178e2c864e4fe2646d4a786fba64eda0aa9920e5e4b"
RESULTS = []
CLE = "cle-de-test-e2e"  # clé factice, propre au test
AUTH = {"Authorization": f"Bearer {CLE}"}
TEXTE_MOCK = "Texte rédigé par le faux serveur Messages pour le test."
MOCK_REQUETES = []


class FauxMessagesAPI(http.server.BaseHTTPRequestHandler):
    """Imite POST /v1/messages : enregistre la requête, renvoie un message minimal."""

    def do_POST(self):
        corps = json.loads(self.rfile.read(int(self.headers.get("content-length", 0))) or b"{}")
        MOCK_REQUETES.append({"chemin": self.path, "corps": corps,
                              "beta": self.headers.get("anthropic-beta")})
        texte = json.dumps(corps, ensure_ascii=False)
        if "PANNE-LLM" in texte:
            statut, rep = 500, {"type": "error", "error": {"type": "api_error", "message": "panne simulée"}}
        else:
            statut, rep = 200, {"id": "msg_faux", "type": "message", "role": "assistant",
                                "model": corps.get("model"), "content": [{"type": "text", "text": TEXTE_MOCK}],
                                "stop_reason": "end_turn", "stop_sequence": None,
                                "usage": {"input_tokens": 10, "output_tokens": 12}}
        data = json.dumps(rep).encode()
        self.send_response(statut)
        self.send_header("content-type", "application/json")
        self.send_header("content-length", str(len(data)))
        self.end_headers()
        self.wfile.write(data)

    def log_message(self, *a):
        pass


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
    async with httpx.AsyncClient(timeout=60, headers=AUTH) as hc:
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
    mock = http.server.ThreadingHTTPServer(("127.0.0.1", 0), FauxMessagesAPI)
    threading.Thread(target=mock.serve_forever, daemon=True).start()
    mock_url = f"http://127.0.0.1:{mock.server_address[1]}"
    env = {**os.environ, "KEO_A2A_URL": base + "/", "KEO_API_KEYS": CLE, "KEO_RATE_LIMIT": "40",
           "KEO_LLM": "anthropic", "KEO_LLM_DONNEES_AUTORISEES": "1", "KEO_LLM_MAX_RETRIES": "0",
           "ANTHROPIC_BASE_URL": mock_url, "ANTHROPIC_API_KEY": "cle-factice-pour-faux-serveur"}
    env.pop("ANTHROPIC_AUTH_TOKEN", None)
    print(f"faux serveur Messages API : {mock_url}")
    log_path = os.path.join(HERE, ".e2e_server.log")
    log = open(log_path, "w", encoding="utf-8")
    srv = subprocess.Popen([sys.executable, "-m", "uvicorn", "server:app", "--host", "127.0.0.1",
                            "--port", str(port)], cwd=HERE, env=env, stdout=log, stderr=subprocess.STDOUT)
    print(f"\n(a) serveur A2A lancé en arrière-plan : pid {srv.pid}, {base}")
    try:
        with httpx.Client(base_url=base, timeout=60, headers=AUTH) as c:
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
            check("MCP keo-local expose 8 outils",
                  sorted(r.json()["outils"]) == [
                      "keo_crisis_protocol", "keo_list", "keo_ms_fiche", "keo_psy_fiche",
                      "keo_read", "keo_search", "keo_status", "local_sha256",
                  ])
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
            print("\n(e) authentification")
            r = c.post("/execute", json={"requete": "bonjour"}, headers={"Authorization": ""})
            show("POST /execute sans clé", r)
            check("sans clé → 401", r.status_code == 401 and r.headers.get("www-authenticate") == "Bearer")
            r = c.post("/execute", json={"requete": "bonjour"}, headers={"Authorization": "Bearer mauvaise"})
            check("mauvaise clé → 401", r.status_code == 401)
            r = c.post("/", json={"jsonrpc": "2.0", "id": 1, "method": "SendMessage", "params": {}},
                       headers={"Authorization": ""})
            check("JSON-RPC A2A sans clé → 401", r.status_code == 401)
            r = httpx.get(base + "/health", timeout=30)
            check("/health public (sans clé) et authentification annoncée",
                  r.status_code == 200 and r.json()["authentification"] is True)
            check("Agent Card : schéma de sécurité Bearer déclaré",
                  card.get("securitySchemes", {}).get("bearer", {}).get("httpAuthSecurityScheme", {})
                  .get("scheme") == "Bearer", json.dumps(card.get("securitySchemes"), ensure_ascii=False))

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
            check("URGENCE : aucun appel au modèle d'IA (réponse déterministe)",
                  MOCK_REQUETES == [] and "llm=AUCUN (URGENCE" in d["trace"])

            r = c.post("/execute", json={"requete": "J'ai des idées noires, aide-moi"})
            show("POST /execute même requête, territoire inconnu", r)
            rep = r.json()["reponse"]
            check("territoire inconnu : aucun numéro transposé (§22)",
                  "3114" not in rep and "112" not in rep and "numéro d'urgence de ton pays" in rep)

            r = c.post("/execute", json={"requete": "/ms024 anonymiser une note", "territoire": "FR"})
            show("POST /execute « /ms024 »", r)
            d = r.json()
            check("commande /ms024 → fiche MS024", [f["id"] for f in d["fiches"]] == ["MS024"])
            check("commande /ms024 → fiche complète (usage, procédure en 8 étapes, sortie, contrôle)",
                  all(x in d["reponse"] for x in ("**Usage:**", "**Procédure:** 1)", " 8) Si le risque demeure",
                                                  "**Sortie:**", "**Contrôle qualité:**"))
                  and "MS025" not in d["reponse"])

            print("\n(f) rédacteur IA (faux serveur Messages API)")
            check("STANDARD : un appel à l'API Messages", len(MOCK_REQUETES) == 1, str(len(MOCK_REQUETES)))
            if MOCK_REQUETES:
                q = MOCK_REQUETES[0]
                corps = q["corps"]
                print(json.dumps({k: corps.get(k) for k in ("model", "max_tokens", "output_config", "fallbacks")}
                                 | {"chemin": q["chemin"], "anthropic-beta": q["beta"]}, ensure_ascii=False))
                check("requête : modèle claude-opus-5-5, consignes KEO, fiche MS024 transmise",
                      corps.get("model") == "claude-opus-5-5" and "Aucun diagnostic" in corps.get("system", "")
                      and "MS024" in corps["messages"][0]["content"])
                check("requête : repli serveur en cas de refus (fallbacks=default + bêta)",
                      corps.get("fallbacks") == "default" and "server-side-fallback-2026-07-01" in (q["beta"] or ""))
            check("réponse : texte du modèle inséré, lignes 8.7 et 8.22 conservées",
                  TEXTE_MOCK in d["reponse"] and "8.7 — Fiche MS024" in d["reponse"]
                  and "rédigée par un modèle d'IA (claude-opus-5-5)" in d["reponse"])
            check("trace : llm=claude-opus-5-5", "llm=claude-opus-5-5 ·" in d["trace"], d["trace"])
            r = c.post("/execute", json={"requete": "/psy001 PANNE-LLM test de repli"})
            show("POST /execute avec API Messages en panne (500)", r)
            check("API en panne → réponse par gabarit et trace REPLI",
                  r.status_code == 200 and TEXTE_MOCK not in r.json()["reponse"]
                  and "llm=REPLI gabarit (erreur API 500)" in r.json()["trace"])

            r = c.post("/execute", json={"requete": "/psy999"})
            show("POST /execute « /psy999 »", r)
            check("identifiant inconnu → ID INCONNU, rien d'inventé",
                  r.json()["reponse"].startswith("ID INCONNU") and r.json()["fiches"] == [])

            r = c.post("/execute", json={"requete": ""})
            show("POST /execute requête vide", r)
            check("requête vide refusée (400)", r.status_code == 400)

        text = asyncio.run(a2a_client_test(base))
        check("protocole A2A (JSON-RPC, client officiel, avec clé) : réponse + trace PSY004",
              "[KEO|LIVE]" in text and "fiche=PSY004" in text and "3114" in text)

        print("\n(e) limitation de débit")
        codes = [httpx.post(base + "/execute", content=b"{", headers=AUTH, timeout=30).status_code
                 for _ in range(45)]
        check("débit dépassé → 429", 429 in codes, f"{codes.count(400)}×400, {codes.count(429)}×429")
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
        mock.shutdown()

    sys.path.insert(0, HERE)
    from orchestrator import llm_depuis_env
    check("garde AIPD : KEO_LLM=anthropic sans déclaration → modèle bloqué",
          llm_depuis_env({"KEO_LLM": "anthropic"})[0] is None
          and "BLOQUÉ" in llm_depuis_env({"KEO_LLM": "anthropic"})[1])
    r = subprocess.run([sys.executable, "-c", "import server"], cwd=HERE, capture_output=True, text=True,
                       env={**os.environ, "KEO_REQUIRE_AUTH": "1", "KEO_API_KEYS": ""})
    check("KEO_REQUIRE_AUTH=1 sans clé → démarrage refusé",
          r.returncode != 0 and "démarrage refusé" in r.stderr, r.stderr.strip().splitlines()[-1][:120])
    check("ZIP d'archive inchangé (SHA-256)", sha256_file(ZIP) == zip_avant == ZIP_SHA)
    ok = sum(1 for _, v in RESULTS if v)
    print(f"\nBILAN : {ok}/{len(RESULTS)} contrôles réussis — {'SUCCÈS' if ok == len(RESULTS) else 'ÉCHEC'}")
    return 0 if ok == len(RESULTS) else 1


if __name__ == "__main__":
    sys.exit(main())
