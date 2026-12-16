#!/usr/bin/env python3
"""Test du refus sans clé du serveur A2A KEO déployé, journal brut sur la sortie standard.

À lancer sans clé : le script n'en lit aucune et n'envoie qu'une clé fausse, volontairement.
Il vérifie les routes publiques (/health, Agent Card), puis le refus 401 des routes
protégées, sans clé et avec une clé fausse. Le refus doit venir du serveur KEO lui-même
(corps « [BLOQUÉ] authentification requise », en-tête WWW-Authenticate: Bearer), et non
de l'hébergeur. Si une clé est ajoutée en chemin (proxy réseau), ces refus ne peuvent pas
être observés : le script échoue.
Usage : python3 test_refus_sans_cle.py https://<service>
Dépendance : httpx.
"""
import datetime
import json
import os
import ssl
import sys
import time

import httpx

BASE = sys.argv[1].rstrip("/")
CTX = ssl.create_default_context(cafile=os.environ.get("SSL_CERT_FILE"))
TEXTE = "Message de test du refus sans clé"
REFUS_KEO = "[BLOQUÉ] authentification requise"
BILAN = []


def check(nom, ok, detail=""):
    BILAN.append(bool(ok))
    print(f"  [{'PASS' if ok else 'FAIL'}] {nom}" + (f" — {detail}" if detail else ""))


def appel(c, methode, chemin, **kw):
    t0 = time.monotonic()
    r = c.request(methode, chemin, **kw)
    print(f"\n>>> {methode} {chemin}")
    print(f"<<< HTTP {r.status_code} en {time.monotonic() - t0:.2f} s · "
          f"WWW-Authenticate : {r.headers.get('www-authenticate', '-')}")
    return r


def main():
    print(f"Test du refus sans clé — {datetime.datetime.now(datetime.timezone.utc):%Y-%m-%d %H:%M:%S} UTC")
    print(f"Service : {BASE} ; aucune vraie clé lue ni envoyée")
    with httpx.Client(base_url=BASE, timeout=120, verify=CTX) as c:
        r = appel(c, "GET", "/health")
        h = r.json()
        print(json.dumps({k: h.get(k) for k in ("statut", "maitre_conforme", "authentification", "crise_c3",
                                                 "url_publique")}, ensure_ascii=False))
        check("/health public : statut ok, maître conforme, authentification active",
              r.status_code == 200 and h.get("statut") == "ok" and h.get("maitre_conforme") and h.get("authentification"))
        check("/health : adresse publique = adresse du service", h.get("url_publique") == BASE + "/", h.get("url_publique"))

        r = appel(c, "GET", "/.well-known/agent-card.json")
        check("Agent Card publique : schéma Bearer annoncé",
              r.status_code == 200 and "bearer" in r.json().get("securitySchemes", {}))

        rpc = {"jsonrpc": "2.0", "id": 1, "method": "SendMessage",
               "params": {"message": {"role": "ROLE_USER", "messageId": "test-refus", "parts": [{"text": TEXTE}]}}}
        essais = [
            ("POST /execute sans clé", "/execute", {"json": {"requete": TEXTE}}),
            ("POST /execute avec une clé fausse", "/execute",
             {"json": {"requete": TEXTE}, "headers": {"Authorization": "Bearer cle-fausse-de-test"}}),
            ("POST / (JSON-RPC A2A) sans clé", "/", {"json": rpc}),
        ]
        for nom, chemin, kw in essais:
            r = appel(c, "POST", chemin, **kw)
            print(f"corps : {r.text[:200]}")
            check(f"{nom} : refus 401 par le serveur KEO, texte de la requête non renvoyé",
                  r.status_code == 401 and r.headers.get("www-authenticate") == "Bearer"
                  and REFUS_KEO in r.text and TEXTE not in r.text, f"HTTP {r.status_code}")

    print(f"\nBILAN : {sum(BILAN)}/{len(BILAN)} contrôles réussis — {'SUCCÈS' if all(BILAN) else 'ÉCHEC'}")
    return 0 if all(BILAN) else 1


if __name__ == "__main__":
    sys.exit(main())
