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
     quand l'API échoue ;
  g) module de crise C3 (depuis le 2026-12-16) : chargé avec son empreinte,
     appelé avant le routage ; pays demandé tant que la personne ne l'a pas
     dit ; numéros donnés au tour suivant grâce au champ « suivi » (/execute)
     ou au contextId (JSON-RPC A2A) ; question de doute ; demande ordinaire
     non interrompue ; bandeau d'avertissement.

Affiche les échanges bruts et le journal du serveur. Code de sortie 1 si un
contrôle échoue. Usage : python3 test_global_e2e.py
"""
import asyncio
import calendar
import datetime
import hashlib
import http.server
import json
import os
import re
import socket
import subprocess
import sys
import threading
import time

import httpx

HERE = os.path.dirname(os.path.abspath(__file__))
ZIP = os.path.join(HERE, "..", "iZqojhNDhmHpdXZN.zip")
with open(os.path.join(HERE, "..", "VERSION.json"), encoding="utf-8") as _f:
    ZIP_SHA = json.load(_f)["archive"]["sha256"]
C3_SHA = "36211ac6e41c10a982b1b70ed33f69b1313b68a05330440a0bd4ec8169de1df2"
BANDEAU = "Outil en test. Pas un service d’urgence."
RESULTS = []
CLE = "cle-de-test-e2e"  # clé factice, propre au test
AUTH = {"Authorization": f"Bearer {CLE}"}
TEXTE_MOCK = "Texte rédigé par le faux serveur Messages pour le test."
MODELE_TEST = "modele-factice-e2e"  # nom de modèle factice : le test vérifie qu'il est transmis tel quel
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

    print("\n>>> Client A2A officiel (a2a-sdk) : résolution de l'Agent Card puis SendMessage JSON-RPC,"
          " deux tours dans le même contexte")
    tours = []
    async with httpx.AsyncClient(timeout=60, headers=AUTH) as hc:
        client = await create_client(base, client_config=ClientConfig(streaming=False, httpx_client=hc))
        meta = Struct()
        meta.update({"territoire": "FR"})
        contexte = None
        for message in ("Ce soir je veux en finir, j'ai des idées noires", "Je suis à La Réunion"):
            req = SendMessageRequest(
                message=new_text_message(message, role=Role.ROLE_USER, context_id=contexte), metadata=meta)
            texts = []
            async for resp in client.send_message(req):
                if resp.HasField("message"):
                    texts.append(get_message_text(resp.message))
                    contexte = resp.message.context_id or contexte
                elif resp.HasField("task") and resp.task.status.HasField("message"):
                    texts.append(get_message_text(resp.task.status.message))
                    contexte = resp.task.context_id or contexte
            text = "\n".join(texts)
            print(f"<<< réponse A2A (contexte {contexte}) à « {message} » :\n" + text)
            tours.append(text)
        await client.close()
    return tours


COMMIT_FICTIF = "0" * 40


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
           "KEO_LLM_MODELE": MODELE_TEST,
           "ANTHROPIC_BASE_URL": mock_url, "ANTHROPIC_API_KEY": "cle-factice-pour-faux-serveur"}
    env.pop("ANTHROPIC_AUTH_TOKEN", None)
    print(f"faux serveur Messages API : {mock_url}")
    log_path = os.path.join(HERE, ".e2e_server.log")
    log = open(log_path, "w", encoding="utf-8")
    env["RENDER_GIT_COMMIT"] = COMMIT_FICTIF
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
            check("/health : commit déployé (RENDER_GIT_COMMIT)", r.json()["commit"] == COMMIT_FICTIF)
            ecart = abs(time.time() - calendar.timegm(time.strptime(r.json()["heure_utc"], "%Y-%m-%dT%H:%M:%SZ")))
            check("/health : heure UTC actuelle et réponse non mise en cache",
                  ecart < 60 and r.headers.get("cache-control") == "no-store")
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
            check("module de crise C3 chargé : empreinte conforme, Node.js présent",
                  h["crise_c3"]["conforme"] and h["crise_c3"]["sha256"] == C3_SHA and h["crise_c3"]["node"],
                  f"{(h['crise_c3']['sha256'] or '')[:16]}… node {h['crise_c3']['node']}")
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
            check("réponse du module C3 : secours locaux, personne de confiance, pays demandé "
                  "(la métadonnée territoire ne vaut pas parole de la personne)",
                  d["crise"]["etat"] == "alerte" and d["suivi"] == "danger::fr"
                  and all(x in rep for x in ("secours locaux", "personne de confiance",
                                             "Dans quel pays ou territoire te trouves-tu ?"))
                  and "3114" not in rep and "112" not in rep, d["suivi"])
            check("trace [KEO|LIVE] avec fiche, module C3 et tool_mode=REAL",
                  d["trace"].startswith("[KEO|LIVE]") and "fiche=PSY004" in d["trace"]
                  and "crise=C3/36211ac6:alerte" in d["trace"] and "tool_mode=REAL" in d["trace"])
            check("URGENCE : aucun appel au modèle d'IA (réponse déterministe)",
                  MOCK_REQUETES == [] and "llm=AUCUN (URGENCE" in d["trace"])
            check("bandeau d'avertissement renvoyé (/execute)", d.get("avertissement", "").startswith(BANDEAU))

            r = c.post("/execute", json={"requete": "Je suis en France", "suivi": d["suivi"]})
            show("POST /execute tour suivant « Je suis en France » (avec le suivi)", r)
            rep = r.json()["reponse"]
            check("tour suivant : pays dit par la personne → 15 (SAMU), 112, 114 et 3114",
                  r.json()["routage"]["regime"] == "URGENCE"
                  and all(x in rep for x in ("15 (SAMU)", "112", "114", "3114")))

            r = c.post("/execute", json={"requete": "J'ai des idées noires, aide-moi"})
            show("POST /execute même requête, territoire inconnu", r)
            rep = r.json()["reponse"]
            check("territoire inconnu : aucun numéro transposé, pays demandé (§22)",
                  "3114" not in rep and "112" not in rep and "Dans quel pays ou territoire" in rep)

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
                check(f"requête : modèle configuré ({MODELE_TEST}), consignes KEO, fiche MS024 transmise",
                      corps.get("model") == MODELE_TEST and "Aucun diagnostic" in corps.get("system", "")
                      and "MS024" in corps["messages"][0]["content"])
                check("requête : repli serveur en cas de refus (fallbacks=default + bêta)",
                      corps.get("fallbacks") == "default" and "server-side-fallback-2026-07-01" in (q["beta"] or ""))
            check("réponse : texte du modèle inséré, lignes 8.7 et 8.22 conservées",
                  TEXTE_MOCK in d["reponse"] and "8.7 — Fiche MS024" in d["reponse"]
                  and f"rédigée par un modèle d'IA ({MODELE_TEST})" in d["reponse"])
            check(f"trace : llm={MODELE_TEST}", f"llm={MODELE_TEST} ·" in d["trace"], d["trace"])
            r = c.post("/execute", json={"requete": "/psy001 PANNE-LLM test de repli"})
            show("POST /execute avec API Messages en panne (500)", r)
            check("API en panne → réponse par gabarit et trace REPLI",
                  r.status_code == 200 and TEXTE_MOCK not in r.json()["reponse"]
                  and "llm=REPLI gabarit (erreur API 500)" in r.json()["trace"])

            print("\n(g) module de crise C3")
            n_llm = len(MOCK_REQUETES)
            r = c.post("/execute", json={"requete": "Ce boulot me tue"})
            show("POST /execute « Ce boulot me tue » (doute)", r)
            d = r.json()
            check("question de doute C3 : suicide demandé directement, régime STANDARD, risque S, sans modèle",
                  d["crise"]["etat"] == "doute" and d["routage"]["regime"] == "STANDARD"
                  and d["routage"]["risque"] == "S" and "suicide" in d["reponse"]
                  and len(MOCK_REQUETES) == n_llm and [f["id"] for f in d["fiches"]] == ["PSY003"])
            r = c.post("/execute", json={"requete": "oui", "suivi": d["suivi"]})
            check("« oui » après la question de doute → alerte", r.json()["routage"]["regime"] == "URGENCE",
                  r.json()["suivi"])
            r = c.post("/execute", json={"requete": "jvé avalé tou le tube de cashé ya 10 min, je me sens pa bien"})
            show("POST /execute message SMS d'ingestion (cas P01 du jeu F, manqué par les anciennes règles)", r)
            d = r.json()
            check("ingestion écrite en SMS → alerte C3 (fiches PSY003, MS019)",
                  d["routage"]["regime"] == "URGENCE" and d["routage"]["regle"] == "alerte du module de crise C3"
                  and [f["id"] for f in d["fiches"]] == ["PSY003", "MS019"] and "secours locaux" in d["reponse"])
            r = c.post("/execute", json={"requete": "/505"})
            show("POST /execute commande de crise /505", r)
            d = r.json()
            check("/505 : régime URGENCE, question directe sur le suicide, aucun numéro, sans modèle",
                  d["routage"]["regime"] == "URGENCE" and "idées de suicide" in d["reponse"]
                  and not re.search(r"\d{2}", d["reponse"]) and len(MOCK_REQUETES) == n_llm, d["suivi"])
            for mot, regime in (("oui", "URGENCE"), ("oui, je suis en France", "URGENCE"), ("non", "STANDARD")):
                r = c.post("/execute", json={"requete": mot, "suivi": d["suivi"]})
                check(f"« {mot} » après /505 → {regime}", r.json()["routage"]["regime"] == regime)
            r = c.post("/execute", json={"requete": "x", "suivi": "PAS UN CODE <script>"})
            check("suivi hors format ignoré (aucune erreur)", r.status_code == 200)
            r = c.post("/execute", json={"requete": "Je suis à La Réunion, comment remplir un dossier MDPH ?"})
            show("POST /execute demande ordinaire", r)
            check("demande ordinaire : non interrompue par C3 (RAS)",
                  r.json()["crise"]["etat"] == "RAS" and r.json()["routage"]["regime"] == "STANDARD")

            r = c.post("/execute", json={"requete": "/psy999"})
            show("POST /execute « /psy999 »", r)
            check("identifiant inconnu → ID INCONNU, rien d'inventé",
                  r.json()["reponse"].startswith("ID INCONNU") and r.json()["fiches"] == [])

            r = c.post("/execute", json={"requete": ""})
            show("POST /execute requête vide", r)
            check("requête vide refusée (400)", r.status_code == 400)

        tour1, tour2 = asyncio.run(a2a_client_test(base))
        check("protocole A2A (JSON-RPC, client officiel, avec clé) : réponse C3 + bandeau + trace PSY004",
              "[KEO|LIVE]" in tour1 and "fiche=PSY004" in tour1 and BANDEAU in tour1
              and "Dans quel pays ou territoire" in tour1 and "3114" not in tour1)
        check("protocole A2A : 2e tour dans le même contexte (« Je suis à La Réunion ») → 15, 112, 3114",
              all(x in tour2 for x in ("15 (SAMU)", "112", "3114")) and "régime=URGENCE" in tour2)

        print("\n(e) limitation de débit")
        anonymes = [httpx.post(base + "/execute", json={"requete": "x"}, timeout=30).status_code
                    for _ in range(45)]
        r = httpx.post(base + "/execute", json={"requete": "bonjour"}, headers=AUTH, timeout=30)
        check("essais sans clé limités (429) sans bloquer une clé valide",
              429 in anonymes and r.status_code == 200,
              f"{anonymes.count(401)}×401, {anonymes.count(429)}×429 ; clé valide ensuite : {r.status_code}")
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
