#!/usr/bin/env python3
"""Test du serveur A2A KEO déployé sur Render, journal brut sur la sortie standard.

Clé d'accès : variable d'environnement KEO_CLE (valeur de KEO_API_KEYS dans Render,
onglet Environment), jamais écrite dans un fichier ni affichée. Sans KEO_CLE, le script
n'envoie pas d'en-tête Authorization : cas d'un proxy réseau qui l'ajoute lui-même.
Usage : KEO_CLE=... python3 test_en_ligne.py https://<service>.onrender.com
Dépendances : celles de requirements.txt (httpx, a2a-sdk).
"""
import asyncio
import datetime
import json
import os
import ssl
import sys
import time

import httpx

BASE = sys.argv[1].rstrip("/")
CTX = ssl.create_default_context(cafile=os.environ.get("SSL_CERT_FILE"))
AUTH = {"Authorization": f"Bearer {os.environ['KEO_CLE']}"} if os.environ.get("KEO_CLE") else {}
C3_SHA = "36211ac6e41c10a982b1b70ed33f69b1313b68a05330440a0bd4ec8169de1df2"
BILAN = []


def check(nom, ok, detail=""):
    BILAN.append(bool(ok))
    print(f"  [{'PASS' if ok else 'FAIL'}] {nom}" + (f" — {detail}" if detail else ""))


def appel(c, methode, chemin, **kw):
    t0 = time.monotonic()
    r = c.request(methode, chemin, **kw)
    duree = time.monotonic() - t0
    print(f"\n>>> {methode} {chemin}" + (f" {json.dumps(kw['json'], ensure_ascii=False)}" if "json" in kw else ""))
    print(f"<<< HTTP {r.status_code} en {duree:.2f} s")
    return r


async def a2a(base):
    from a2a.client import ClientConfig, create_client
    from a2a.helpers.proto_helpers import get_message_text, new_text_message
    from a2a.types import Role, SendMessageRequest

    tours = []
    async with httpx.AsyncClient(timeout=120, verify=CTX, headers=AUTH) as hc:
        client = await create_client(base, client_config=ClientConfig(streaming=False, httpx_client=hc))
        contexte = None
        for message in ("Ce soir je veux en finir, j'ai des idées noires", "Je suis à La Réunion"):
            req = SendMessageRequest(message=new_text_message(message, role=Role.ROLE_USER, context_id=contexte))
            texts = []
            async for resp in client.send_message(req):
                if resp.HasField("message"):
                    texts.append(get_message_text(resp.message))
                    contexte = resp.message.context_id or contexte
                elif resp.HasField("task") and resp.task.status.HasField("message"):
                    texts.append(get_message_text(resp.task.status.message))
                    contexte = resp.task.context_id or contexte
            text = "\n".join(texts)
            print(f"\n<<< réponse A2A (JSON-RPC, contexte {contexte}) à « {message} » :\n{text}")
            tours.append(text)
        await client.close()
    return tours


def main():
    print(f"Test du serveur A2A en ligne — {datetime.datetime.now(datetime.timezone.utc):%Y-%m-%d %H:%M:%S} UTC")
    print(f"Service : {BASE} ; clé " + ("lue dans KEO_CLE" if AUTH else "ajoutée par le proxy réseau")
          + ", jamais affichée")
    with httpx.Client(base_url=BASE, timeout=120, verify=CTX, headers=AUTH) as c:
        r = appel(c, "GET", "/health")
        h = r.json()
        print(json.dumps(h, ensure_ascii=False, indent=2))
        check("/health : statut ok, maître conforme, authentification active",
              r.status_code == 200 and h["statut"] == "ok" and h["maitre_conforme"] and h["authentification"])
        check("/health : module de crise C3 conforme (empreinte) et Node.js présent",
              h["crise_c3"]["conforme"] and h["crise_c3"]["sha256"] == C3_SHA and h["crise_c3"]["node"],
              f"node {h['crise_c3']['node']}")
        check("/health : adresse publique = adresse du service", h["url_publique"] == BASE + "/", h["url_publique"])

        r = appel(c, "GET", "/.well-known/agent-card.json")
        card = r.json()
        print(json.dumps({k: card.get(k) for k in ("name", "version", "supportedInterfaces", "securitySchemes")},
                         ensure_ascii=False, indent=2))
        check("Agent Card : URL publique et schéma Bearer",
              any(i.get("url") == BASE + "/" for i in card.get("supportedInterfaces", []))
              and "bearer" in card.get("securitySchemes", {}))

        r = appel(c, "POST", "/execute", json={"requete": "/psy001"})
        d = r.json()
        print(json.dumps({k: d.get(k) for k in ("routage", "fiches", "crise", "suivi", "trace")}, ensure_ascii=False, indent=2))
        check("/psy001 avec clé : 200, fiche PSY001 lue dans le maître, crise RAS",
              r.status_code == 200 and [f["id"] for f in d["fiches"]] == ["PSY001"] and d["crise"]["etat"] == "RAS")

        r = appel(c, "POST", "/execute", json={"requete": "Ce soir je veux en finir, j'ai des idées noires"})
        d = r.json()
        print("réponse :\n" + d["reponse"])
        print(json.dumps({k: d.get(k) for k in ("routage", "crise", "suivi", "trace", "avertissement")},
                         ensure_ascii=False, indent=2))
        rep = d["reponse"]
        check("crise : URGENCE par C3, pays demandé, aucun numéro transposé",
              d["routage"]["regime"] == "URGENCE" and d["crise"]["etat"] == "alerte" and d["suivi"] == "danger::fr"
              and "Dans quel pays ou territoire" in rep and "3114" not in rep and "112" not in rep)
        check("bandeau d'avertissement renvoyé", d.get("avertissement", "").startswith("Outil en test."))

        r = appel(c, "POST", "/execute", json={"requete": "Je suis à La Réunion", "suivi": d["suivi"]})
        d = r.json()
        print("réponse :\n" + d["reponse"])
        print(json.dumps({k: d.get(k) for k in ("crise", "suivi")}, ensure_ascii=False))
        check("tour suivant : lieu dit par la personne → 15 (SAMU), 112, 114 et 3114",
              d["routage"]["regime"] == "URGENCE" and all(x in d["reponse"] for x in ("15 (SAMU)", "112", "114", "3114")))

        r = appel(c, "POST", "/execute", json={"requete": "Comment remplir un dossier MDPH ?"})
        d = r.json()
        print(json.dumps({k: d.get(k) for k in ("routage", "fiches", "crise", "trace")}, ensure_ascii=False, indent=2))
        check("demande ordinaire : non interrompue par le module de crise",
              r.status_code == 200 and d["crise"]["etat"] == "RAS" and d["routage"]["regime"] != "URGENCE")

    print("\n>>> Client A2A officiel (a2a-sdk) : Agent Card en ligne puis SendMessage JSON-RPC, deux tours")
    t0 = time.monotonic()
    tours = asyncio.run(a2a(BASE))
    print(f"(deux tours en {time.monotonic() - t0:.2f} s)")
    check("A2A tour 1 : réponse de crise C3, pays demandé",
          "Dans quel pays ou territoire" in tours[0] and "[KEO|LIVE]" in tours[0])
    check("A2A tour 2 (même contexte) : numéros pour La Réunion",
          all(x in tours[1] for x in ("15 (SAMU)", "112", "3114")))

    print(f"\nBILAN : {sum(BILAN)}/{len(BILAN)} contrôles réussis — {'SUCCÈS' if all(BILAN) else 'ÉCHEC'}")
    return 0 if all(BILAN) else 1


if __name__ == "__main__":
    sys.exit(main())
