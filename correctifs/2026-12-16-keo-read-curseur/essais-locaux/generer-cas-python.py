#!/usr/bin/env python3
"""Enregistre les sorties de keo_read du serveur local Python, pour les comparer au pont Lovable.

Usage : python3 -I generer-cas-python.py <dépôt KEO-UDVI-EBP-ARCHIVE> <fichier JSON de sortie>
Le JSON est lu par comparaison.test.ts (essai local du pont patché).
"""
import importlib.util
import json
import pathlib
import sys

depot, sortie = pathlib.Path(sys.argv[1]), pathlib.Path(sys.argv[2])
spec = importlib.util.spec_from_file_location("s", depot / ".github/keo-mcp/keo_mcp_server.py")
s = importlib.util.module_from_spec(spec)
spec.loader.exec_module(s)

M = s.MASTER_PATH
ORCH = "keo-agent-orchestration-workflows-agents.zip/keo-agent-orchestration-workflows-agents/"
FICHIERS = [M, ORCH + "SYSTEM_INSTRUCTIONS.md", ORCH + "workflows/routing.md",
            "keo-memoire-knowledge-connaissances.zip/keo-memoire-knowledge-connaissances/knowledge/ps-ms-catalog.md"]


def appel(args):
    try:
        return {"args": args, "ok": s.call_tool("keo_read", args)}
    except s.InvalidParams as e:
        return {"args": args, "invalid": str(e)}
    except s.ToolError as e:
        return {"args": args, "tool_error": str(e)}


cas = []
for off in (0, 1, 59999, 60000, 120000, 180000, 180647, 180648, 200000):
    cas.append(appel({"path": M, "offset": off}))
for lim in (1, 7, 7000, 60000, 60001):
    cas.append(appel({"path": M, "limit": lim}))
    cas.append(appel({"path": M, "offset": 123, "limit": lim}))
for f in FICHIERS:  # chaînes complètes de curseurs, taille par défaut puis 7000
    for extra in ({}, {"limit": 7000}):
        args = {"path": f, **extra}
        while True:
            r = appel(args)
            cas.append(r)
            suivant = r["ok"].split("\n", 1)[0].split("nextCursor=")[1].split(" ")[0].rstrip("]")
            if suivant == "null":
                break
            args = {"path": f, **extra, "cursor": suivant}
for args in ({"cursor": "pas-un-curseur"}, {"cursor": "k1!!!!"}, {"cursor": "k1eC55Lno"},
             {"cursor": s._cursor_encode(FICHIERS[3], 100, 100)}, {"cursor": s._cursor_encode(M, 180648, 100)},
             {"cursor": s._cursor_encode(M, 10, 0)}, {"cursor": s._cursor_encode(M, 10, 100), "offset": 5},
             {"offset": -1}, {"limit": 0}, {"cursor": 0}, {"cursor": []}, {"cursor": ""},
             {"cursor": s._cursor_encode(M, 10, 100), "limit": 5}):
    cas.append(appel({"path": M, **args}))
cas.append(appel({"path": "absent.md"}))
cas.append(appel({"path": "absent.md", "cursor": "pas-un-curseur"}))
sortie.write_text(json.dumps(cas, ensure_ascii=False), encoding="utf-8")
print(f"{len(cas)} cas Python enregistrés")
