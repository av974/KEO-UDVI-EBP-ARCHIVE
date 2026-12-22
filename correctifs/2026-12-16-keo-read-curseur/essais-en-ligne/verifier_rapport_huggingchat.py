#!/usr/bin/env python3
"""Confronte le compte rendu HuggingChat du 2026-12-17 (relayé par l'utilisateur) au serveur et au maître réels.

Usage : python3 -I verifier_rapport_huggingchat.py <dépôt KEO-UDVI-EBP-ARCHIVE> [<dossier brut/ de test_en_ligne.py>]
Lit le maître dans le ZIP d'archive, en mémoire, sans extraction.
"""
import importlib.util
import io
import json
import pathlib
import re
import sys
import zipfile

depot = pathlib.Path(sys.argv[1])
brut = pathlib.Path(sys.argv[2]) if len(sys.argv) > 2 else None
spec = importlib.util.spec_from_file_location("s", depot / ".github/keo-mcp/keo_mcp_server.py")
s = importlib.util.module_from_spec(spec)
spec.loader.exec_module(s)
M = s.MASTER_PATH
z = zipfile.ZipFile(depot / "iZqojhNDhmHpdXZN.zip")
maitre = zipfile.ZipFile(io.BytesIO(z.read("KEO-UDVI-EBP_maitre-master.zip"))).read(
    "KEO-UDVI-EBP_maitre-master/keo-udvi-ebp.md").decode("utf-8")
print(f"maître : {len(maitre)} caractères")

print("\n== 1. Curseurs annoncés par HuggingChat, comparés à ceux du serveur")
annonces = {1: "k1NjAwMDAuNjAwMDAuODQyYTUzZGQ", 2: "k1MTIwMDAwLjYwMDAwLjg0MmE1M2Rk", 3: "k1MTgwMDAwLjYwMDAwLjg0MmE1M2Rk"}
for i, c in annonces.items():
    calc = s._cursor_encode(M, 60000 * i, 60000)
    ligne = f"après la tranche {i} : annoncé {c} | serveur Python {calc}"
    egal = c == calc
    if brut:
        r = json.loads((brut / f"{i + 1:02d}-chaine-{i}.json").read_text(encoding="utf-8"))
        en_ligne = re.search(r"nextCursor=(\S+)", r["reponse"]["result"]["content"][0]["text"].split("\n", 1)[0]).group(1)
        ligne += f" | pont en ligne {en_ligne}"
        egal = egal and c == en_ligne
    print(f"{ligne} | {'identiques' if egal else 'DIFFÉRENTS'}")

print("\n== 2. Repères cités : présence exacte dans le maître, et tranche (position // 60000 + 1)")
for c in ["KEO-UDVI-EBP-V15.9.0-FINALE-2026-12-14", "250e3e10", "TRI-7", "tool_mode", "PEAR", "FIPS 203", "HQC",
          "8.29", "P040", "A20", "T-UNK", "cinq conditions", "Non-couplage", "3919", "3133", "3977",
          "1er mars 2026", "3018", "grep -v '^\\*\\*SHA-256:\\*\\*'"]:
    p = maitre.find(c)
    print(f"{c!r:48s} {'présent' if p >= 0 else 'ABSENT '} ; 1re position {p} ; tranche {p // 60000 + 1 if p >= 0 else '-'}")

print("\n== 3. Passages présentés comme cités")
for annonce, motif in (("« exemple territorial (France), à revalider avant diffusion »", r"^### §22\.4 .*$"),
                       ("« joignabilité non testée pour la plupart des entrées »", r"La joignabilité réelle[^.;]*")):
    exact = annonce.strip("« »") in maitre
    m = re.search(motif, maitre, flags=re.M)
    print(f"annoncé : {annonce} | texte exact présent : {exact}")
    print(f"  texte du maître [pos {m.start()}, tranche {m.start() // 60000 + 1}] : {m.group(0)}")
