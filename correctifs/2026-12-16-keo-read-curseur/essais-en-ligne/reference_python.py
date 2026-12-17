#!/usr/bin/env python3
"""Sorties du serveur local Python pour les mêmes appels que l'essai en ligne (keo_status, keo_list, keo_search, keo_read)."""
import hashlib, importlib.util, json, pathlib, sys
depot, sortie = pathlib.Path(sys.argv[1]), pathlib.Path(sys.argv[2])
spec = importlib.util.spec_from_file_location("s", depot / ".github/keo-mcp/keo_mcp_server.py")
s = importlib.util.module_from_spec(spec); spec.loader.exec_module(s)
M = s.MASTER_PATH
cas = {"keo_status": ("keo_status", {}), "keo_list": ("keo_list", {"contains": "keo-udvi-ebp.md"}),
       "keo_search": ("keo_search", {"query": "MS024", "max_results": 3}),
       "keo_read-premier": ("keo_read", {"path": M}), "keo_read-offset-60000": ("keo_read", {"path": M, "offset": 60000}),
       "keo_read-valide10": ("keo_read", {"path": M, "cursor": "k1MTAuMTAwLjg0MmE1M2Rk"})}
for nom, (outil, args) in cas.items():
    out = s.call_tool(outil, args)
    (sortie / f"{nom}.txt").write_text(out, encoding="utf-8")
    print(f"{nom} : SHA-256 {hashlib.sha256(out.encode()).hexdigest()} ; 1re ligne : {out.splitlines()[0][:150]}")
