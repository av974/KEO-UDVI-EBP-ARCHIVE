#!/usr/bin/env python3
"""Essai en ligne de keo_read (curseur) sur le pont publié, par JSON-RPC brut.

Usage : python3 -I test_en_ligne.py <URL /mcp> <dossier de sortie> [--long]
Une requête toutes les PAUSE secondes (limite de débit du pont : 30 par minute et par IP).
Chaque réponse brute est gardée dans <dossier>/brut/NN-<nom>.json ; le journal va sur la sortie.
"""
import hashlib
import json
import sys
import time
import urllib.error
import urllib.request
from pathlib import Path

URL = sys.argv[1]
OUT = Path(sys.argv[2])
LONG = "--long" in sys.argv
PAUSE = 2.5
PROTO = "2025-06-18"
MASTER = "KEO-UDVI-EBP_maitre-master.zip/KEO-UDVI-EBP_maitre-master/keo-udvi-ebp.md"
RAW_SHA = "859b4e1110a772dba8bbac5143b9f026b3bb18c0c3f782a3e56727a97227e162"
NORM_SHA = "250e3e10c945d9c9746d29c6327b8c3d42859094745657e9cf4c69b040119a36"
TOTAL = 180648
PY = {  # curseurs calculés par le serveur local Python
    "suivant60000": "k1NjAwMDAuNjAwMDAuODQyYTUzZGQ",
    "valide10": "k1MTAuMTAwLjg0MmE1M2Rk",
    "autreFichier": "k1MTAwLjEwMC4xNWYzYTY3ZQ",
    "horsLimites": "k1MTgwNjQ4LjEwMC44NDJhNTNkZA",
}

(OUT / "brut").mkdir(parents=True, exist_ok=True)
n = 0
bilan = []


def heure():
    return time.strftime("%H:%M:%S", time.gmtime())


def rpc(nom, method, params):
    """Un appel JSON-RPC ; renvoie (statut HTTP, en-têtes utiles, message JSON)."""
    global n
    n += 1
    if n > 1:
        time.sleep(PAUSE)
    corps = json.dumps({"jsonrpc": "2.0", "id": n, "method": method, "params": params}).encode()
    req = urllib.request.Request(URL, data=corps, method="POST", headers={
        "content-type": "application/json",
        "accept": "application/json, text/event-stream",
        "mcp-protocol-version": PROTO,
        "user-agent": "keo-essai-en-ligne/1",
    })
    try:
        with urllib.request.urlopen(req, timeout=60) as r:
            statut, entetes, texte = r.status, r.headers, r.read().decode("utf-8")
    except urllib.error.HTTPError as e:
        statut, entetes, texte = e.code, e.headers, e.read().decode("utf-8", "replace")
    utiles = {k: entetes.get(k) for k in ("content-type", "x-content-type-options", "retry-after")}
    if "text/event-stream" in (entetes.get("content-type") or ""):
        donnees = "".join(l[5:].lstrip() for l in texte.splitlines() if l.startswith("data:"))
        msg = json.loads(donnees)
    else:
        msg = json.loads(texte) if texte.strip() else None
    (OUT / "brut" / f"{n:02d}-{nom}.json").write_text(
        json.dumps({"heure_utc": heure(), "requete": {"method": method, "params": params},
                    "statut_http": statut, "entetes": utiles, "reponse": msg}, ensure_ascii=False, indent=1),
        encoding="utf-8")
    return statut, utiles, msg


def note(nom, ok, detail):
    bilan.append(ok)
    print(f"T{len(bilan):02d} | {heure()} | {nom} | {detail} | {'OK' if ok else 'ÉCHEC'}", flush=True)


def texte_outil(msg):
    res = msg.get("result") or {}
    return res.get("isError"), "".join(c.get("text", "") for c in res.get("content", []))


def decouper(out):
    tete, _, reste = out.partition("\n")
    import re
    m = re.match(r"^\[(.+?) \| caractères (\d+)-(\d+) sur (\d+) \| nextCursor=(k1[A-Za-z0-9_-]+|null)[^\]]*\]$", tete)
    if not m:
        return None
    fin, total = int(m.group(3)), int(m.group(4))
    suffixe = f"\n[suite : offset={fin}]"
    if fin < total:
        if not reste.endswith(suffixe):
            return None
        reste = reste[: -len(suffixe)]
    return {"tete": tete, "debut": int(m.group(2)), "fin": fin, "total": total,
            "next": None if m.group(5) == "null" else m.group(5), "tranche": reste}


print(f"# Essai en ligne keo_read — début {time.strftime('%Y-%m-%d %H:%M:%S', time.gmtime())} UTC ; protocole {PROTO}")

# 1. tools/list
st, h, msg = rpc("tools-list", "tools/list", {})
outils = {t["name"]: t for t in (msg or {}).get("result", {}).get("tools", [])}
kr = outils.get("keo_read", {})
cur = kr.get("inputSchema", {}).get("properties", {}).get("cursor", {})
ok = (st == 200 and len(outils) == 8 and cur.get("type") == "string"
      and cur.get("pattern") == "^(k1[A-Za-z0-9_-]{4,80})?$" and "nextCursor" in kr.get("description", ""))
note("tools/list", ok, f"HTTP {st} ; {len(outils)} outils ; cursor={json.dumps(cur, ensure_ascii=False)[:120]}")
pl = list(outils.get("keo_list", {}).get("inputSchema", {}).get("properties", {}))
ps = list(outils.get("keo_search", {}).get("inputSchema", {}).get("properties", {}))
note("schémas keo_list / keo_search", pl == ["contains"] and ps == ["query", "path_contains", "max_results"],
     f"keo_list={pl} ; keo_search={ps}")

# 2. Premier appel sans cursor, puis suivre nextCursor jusqu'à null
parts, debuts, cursor, textes = [], [], None, []
while True:
    args = {"path": MASTER, **({"cursor": cursor} if cursor else {})}
    st, h, msg = rpc(f"chaine-{len(parts) + 1}", "tools/call", {"name": "keo_read", "arguments": args})
    err, out = texte_outil(msg or {})
    d = decouper(out) if not err else None
    if d is None:
        note(f"chaîne appel {len(parts) + 1}", False, f"HTTP {st} ; réponse inattendue : {out[:160]!r}")
        break
    textes.append(out)
    parts.append(d["tranche"])
    debuts.append((d["debut"], d["fin"]))
    if len(parts) == 1:
        attendu = f"[{MASTER} | caractères 0-60000 sur {TOTAL} | nextCursor={PY['suivant60000']} (ou offset=60000)]"
        note("premier appel sans cursor", d["tete"] == attendu and out.endswith("\n[suite : offset=60000]"),
             f"HTTP {st} ; en-tête : {d['tete'][len(MASTER) + 3:]}")
    cursor = d["next"]
    if cursor is None or len(parts) > 10:
        break
concat = "".join(parts)
sha = hashlib.sha256(concat.encode("utf-8")).hexdigest()
note("chaîne nextCursor jusqu'à null", len(parts) == 4 and sha == RAW_SHA and cursor is None,
     f"{len(parts)} appels ; tranches {debuts} ; SHA-256 concaténation {sha[:16]}… {'= maître' if sha == RAW_SHA else '≠ maître'}")
note("pas de tranche répétée", len(set(debuts)) == len(debuts), f"débuts distincts : {[a for a, _ in debuts]}")

# 3. Curseur du serveur Python, et lecture à l'ancienne par offset
st, h, msg = rpc("curseur-python", "tools/call", {"name": "keo_read", "arguments": {"path": MASTER, "cursor": PY["valide10"]}})
err, out = texte_outil(msg or {})
d = decouper(out) if not err else None
note("curseur Python valide10 accepté", bool(d) and (d["debut"], d["fin"]) == (10, 110),
     f"HTTP {st} ; {d['tete'][len(MASTER) + 3:] if d else out[:120]}")
st, h, msg = rpc("offset-60000", "tools/call", {"name": "keo_read", "arguments": {"path": MASTER, "offset": 60000}})
err, out = texte_outil(msg or {})
note("offset=60000 (ancien usage) = 2e tranche de la chaîne", len(textes) > 1 and out == textes[1],
     f"HTTP {st} ; {len(out)} caractères ; identique au 2e appel par curseur : {len(textes) > 1 and out == textes[1]}")

# 4. Paramètres invalides → erreur JSON-RPC -32602
invalides = {
    "format": ({"cursor": "pas-un-curseur"}, "[BLOQUÉ] cursor invalide : format inconnu"),
    "autre-fichier": ({"cursor": PY["autreFichier"]}, "[BLOQUÉ] cursor invalide : il appartient à un autre fichier"),
    "hors-limites": ({"cursor": PY["horsLimites"]}, "[BLOQUÉ] cursor invalide : hors limites"),
    "offset-et-cursor": ({"cursor": PY["valide10"], "offset": 5}, "[BLOQUÉ] offset et cursor ne vont pas ensemble : renvoyer nextCursor seul"),
}
for nom, (extra, message) in invalides.items():
    st, h, msg = rpc(f"invalide-{nom}", "tools/call", {"name": "keo_read", "arguments": {"path": MASTER, **extra}})
    e = (msg or {}).get("error") or {}
    ok = (st == 200 and e.get("code") == -32602 and e.get("message") == f"Invalid params: {message}"
          and (msg or {}).get("id") == n and h.get("x-content-type-options") == "nosniff")
    note(f"cursor invalide : {nom}", ok, f"HTTP {st} ; error={json.dumps(e, ensure_ascii=False)[:150]}")

# 5. Autres outils
sorties = {}
for nom, outil, args in (("keo_status", "keo_status", {}),
                         ("keo_list", "keo_list", {"contains": "keo-udvi-ebp.md"}),
                         ("keo_search", "keo_search", {"query": "MS024", "max_results": 3})):
    st, h, msg = rpc(nom, "tools/call", {"name": outil, "arguments": args})
    err, out = texte_outil(msg or {})
    sorties[nom] = out
    (OUT / f"sortie-{nom}.txt").write_text(out, encoding="utf-8")
    print(f"     {nom} : HTTP {st} ; isError={err} ; SHA-256 de la sortie {hashlib.sha256(out.encode()).hexdigest()} ; 1re ligne : {out.splitlines()[0] if out else ''}")
note("keo_status", "V15.9.0-FINALE" in sorties["keo_status"] and NORM_SHA in sorties["keo_status"] and RAW_SHA in sorties["keo_status"],
     "version et empreintes du maître présentes")
note("keo_list", sorties["keo_list"].endswith(MASTER) or MASTER in sorties["keo_list"].splitlines(), sorties["keo_list"].splitlines()[0] if sorties["keo_list"] else "")
note("keo_search", "occurrence(s) de « MS024 » [RÉEL NATIF]" in sorties["keo_search"], sorties["keo_search"].splitlines()[0] if sorties["keo_search"] else "")

# 6. Option : chaîne longue (limit=7000, 26 appels)
if LONG:
    parts, cursor, appels = [], None, 0
    while True:
        args = {"path": MASTER, "limit": 7000, **({"cursor": cursor} if cursor else {})}
        st, h, msg = rpc(f"longue-{appels + 1}", "tools/call", {"name": "keo_read", "arguments": args})
        err, out = texte_outil(msg or {})
        d = decouper(out) if not err else None
        appels += 1
        if d is None:
            break
        parts.append(d["tranche"])
        cursor = d["next"]
        if cursor is None or appels > 40:
            break
    sha = hashlib.sha256("".join(parts).encode("utf-8")).hexdigest()
    note("chaîne longue limit=7000", appels == 26 and sha == RAW_SHA and cursor is None,
         f"{appels} appels ; SHA-256 {sha[:16]}… {'= maître' if sha == RAW_SHA else '≠ maître'}")

print(f"BILAN : {sum(bilan)}/{len(bilan)} contrôles réussis — {'SUCCÈS' if all(bilan) else 'ÉCHEC'} ; {n} requêtes ; fin {heure()} UTC")
