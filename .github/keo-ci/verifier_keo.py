#!/usr/bin/env python3
"""Vérification automatique KEO-UDVI-EBP (bibliothèque standard ; le test du
paquet agent, lui, demande PyYAML, installé par le workflow).

Contrôles, dans l'ordre :
  1. Empreinte SHA-256 du ZIP d'archive (MANIFEST-ZIP.md / README).
  2. Empreintes du maître keo-udvi-ebp.md : brute et normalisée §7.2.1.
  3. Les 40 tests structurels des paquets (skill 14, agent 10, plugins 10,
     instructions 6), exécutés sur une extraction temporaire à plat.
  4. Serveur MCP keo-local : outils annoncés, MS024 trouvé, empreinte du
     maître « correspond », chemin hors dépôt refusé.
  5. Activation multi-agents : AGENTS.md identique aux instructions Copilot,
     CLAUDE.md importe AGENTS.md, .mcp.json déclare keo-local,
     sous-agent et compétence Claude Code identiques à ceux de Copilot,
     six rôles d'orchestration §12.3 et compétence keo-orchestration.

Aucune écriture dans le dépôt : l'extraction se fait dans un dossier
temporaire supprimé à la fin. Code de sortie 1 si un contrôle échoue.
Un hash n'est ni un chiffrement ni une signature (§7.4).
"""
import hashlib
import io
import json
import os
import re
import subprocess
import sys
import tempfile
import zipfile

ROOT = os.path.realpath(os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", ".."))
ZIP = os.path.join(ROOT, "iZqojhNDhmHpdXZN.zip")
SERVER = os.path.join(ROOT, ".github", "keo-mcp", "keo_mcp_server.py")

# VERSION.json : référence recopiée depuis av974/KEO-UDVI-EBP-PACK (scripts/synchroniser.py)
with open(os.path.join(ROOT, "VERSION.json"), encoding="utf-8") as _f:
    REF = json.load(_f)
ZIP_SHA = REF["archive"]["sha256"]
MASTER_ZIP = "KEO-UDVI-EBP_maitre-master.zip"
MASTER_PATH = "KEO-UDVI-EBP_maitre-master/keo-udvi-ebp.md"
MASTER_RAW = "65e67e76a59fe92ed54729ffcf44d0b4c254bfe28fe0f14fc4a9f76e73fc7ee3"
MASTER_NORM = "781d7e204effcbec62d11e503abd666915a54918d70b7200ce3913dcc6b16f90"
MASTER_BYTES = 191917
MASTER_LINES = 1997
PACKAGE_TESTS = [  # (dossier du paquet, script, nombre de tests attendus)
    ("keo-udvi-ebp", "tests/run-structure-tests.py", 14),
    ("keo-agent-orchestration-workflows-agents", "tests/run-structure-tests.py", 10),
    ("keo-plugins-briques-plugins", "tests/run-structure-tests.py", 10),
    ("keo-custom-instructions-instructions-personnalisees", "tests/length-check.py", 6),
]
VERDICT = re.compile(r'"verdict":\s*"([^"]+)",\s*"pass":\s*(\d+),\s*"fail":\s*(\d+)')

results = []


def check(name, ok, detail):
    results.append(ok)
    print(f"[{'PASS' if ok else 'FAIL'}] {name} — {detail}", flush=True)


def normalized(data):
    h = hashlib.sha256()
    for line in data.splitlines(keepends=True):
        if line.startswith(b"**SHA-256:**"):
            continue
        h.update(line if line.endswith(b"\n") else line + b"\n")
    return h.hexdigest()


def check_activation():
    def read(rel):
        p = os.path.join(ROOT, rel)
        return open(p, encoding="utf-8").read() if os.path.isfile(p) else ""
    ci = read(".github/copilot-instructions.md")
    body = ci[ci.find("Tu appliques"):] if "Tu appliques" in ci else None
    check("5a. AGENTS.md = instructions Copilot", bool(body) and read("AGENTS.md").endswith(body),
          "texte normatif identique" if body else "instructions Copilot introuvables")
    check("5b. CLAUDE.md importe AGENTS.md", "@AGENTS.md" in read("CLAUDE.md"), "import @AGENTS.md")
    try:
        srv = json.loads(read(".mcp.json"))["mcpServers"]["keo-local"]
        ok = srv.get("args") == [".github/keo-mcp/keo_mcp_server.py"]
    except (ValueError, KeyError, TypeError):
        ok = False
    check("5c. .mcp.json déclare keo-local", ok, ".github/keo-mcp/keo_mcp_server.py")
    gh_agent = read(".github/agents/keo-udvi-ebp.agent.md").split("---\n", 2)
    cc_agent = read(".claude/agents/keo-udvi-ebp.md").split("---\n", 2)
    check("5d. Sous-agent Claude Code = profil Copilot",
          len(gh_agent) == 3 and len(cc_agent) == 3 and gh_agent[2] == cc_agent[2], "corps identique")
    gh_skill = read(".github/skills/keo-udvi-ebp/SKILL.md")
    check("5e. Compétence Claude Code = compétence Copilot",
          bool(gh_skill) and gh_skill == read(".claude/skills/keo-udvi-ebp/SKILL.md"), "SKILL.md identique")
    roles = ["planificateur", "chercheur", "specialiste", "critique", "garde-fou", "integrateur"]
    bad = [r for r in roles if not all(s in read(f".claude/agents/keo-{r}.md")
                                       for s in (f"name: keo-{r}", "- keo-local", "disallowedTools:"))]
    check("5f. Six rôles d'orchestration §12.3 (sous-agents)", not bad and bool(read(".claude/skills/keo-orchestration/SKILL.md")),
          "manquants : " + ", ".join(bad) if bad else "6/6 + compétence keo-orchestration")
    diff = [r for r in roles if read(f".claude/agents/keo-{r}.md").split("---\n", 2)[-1]
            != read(f".github/agents/keo-{r}.agent.md").split("---\n", 2)[-1]]
    check("5h. Rôles Copilot = rôles Claude Code", not diff, "divergents : " + ", ".join(diff) if diff else "6/6 corps identiques")


def check_mistral_noyau(master):
    """Le noyau §1 recopié dans l'agent et le workflow Mistral doit rester celui du maître."""
    text = master.decode("utf-8")
    start, end = text.find("[KEO-UDVI-EBP :: NOYAU"), text.find("[FIN NOYAU]")
    noyau = text[start:end + len("[FIN NOYAU]")] if start >= 0 and end > start else None
    files = ["keo-agent/main.py", "keo-workflow/apps/worker/src/worker/workflows/keo.py"]
    bad = []
    for rel in files:
        p = os.path.join(ROOT, rel)
        if os.path.isfile(p) and (noyau is None or noyau not in open(p, encoding="utf-8").read()):
            bad.append(rel)
    check("5g. Noyau §1 des agents Mistral = maître", not bad, "divergent : " + ", ".join(bad) if bad else "identique (ou fichiers absents)")


def check_master_dimensions(master):
    size, lines = len(master), master.count(b"\n")
    check("2c. Maître — octets", size == MASTER_BYTES, f"{size}/{MASTER_BYTES}")
    check("2d. Maître — lignes", lines == MASTER_LINES, f"{lines}/{MASTER_LINES}")


def main():
    data = open(ZIP, "rb").read()
    got = hashlib.sha256(data).hexdigest()
    check("1. Empreinte du ZIP", got == ZIP_SHA, f"{got} ({len(data)} octets)")

    with zipfile.ZipFile(io.BytesIO(data)) as z:
        with zipfile.ZipFile(io.BytesIO(z.read(MASTER_ZIP))) as m:
            master = m.read(MASTER_PATH)
    raw, norm = hashlib.sha256(master).hexdigest(), normalized(master)
    check("2a. Maître — empreinte brute", raw == MASTER_RAW, f"{raw} ({len(master)} octets)")
    check("2b. Maître — empreinte normalisée §7.2.1", norm == MASTER_NORM, norm)
    check_master_dimensions(master)
    m = REF["maitre"]
    check("2e. VERSION.json — même maître", (REF["version"], m["sha256_brut"], m["sha256_normalise"], m["octets"], m["lignes"])
          == ("V15.9.2-FINALE", MASTER_RAW, MASTER_NORM, MASTER_BYTES, MASTER_LINES), REF["version"])
    with zipfile.ZipFile(io.BytesIO(data)) as z:
        seen = {n: hashlib.sha256(z.read(n)).hexdigest() for n in z.namelist() if n.endswith(".zip")}
    check("2f. VERSION.json — six paquets", seen == {n: d["sha256"] for n, d in REF["paquets"].items()}, f"{len(seen)}/6")
    guide = open(os.path.join(ROOT, "livrables_finaux", "PROMPTS_INSTALLATION_GITHUB.md"), encoding="utf-8").read()
    check("2g. Empreinte à jour dans les documents", ZIP_SHA in guide and f"{len(data):,} octets".replace(",", " ") in guide
          and ZIP_SHA in open(os.path.join(ROOT, "MANIFEST-ZIP.md"), encoding="utf-8").read(), "guide d'installation et manifeste")

    total = 0
    with tempfile.TemporaryDirectory(prefix="keo-ci-") as tmp:
        with zipfile.ZipFile(io.BytesIO(data)) as z:
            z.extractall(tmp)
        for name in sorted(os.listdir(tmp)):
            if name.endswith(".zip"):
                with zipfile.ZipFile(os.path.join(tmp, name)) as inner:
                    inner.extractall(tmp)
        for pkg, script, expected in PACKAGE_TESTS:
            cwd = os.path.join(tmp, pkg)
            proc = subprocess.run([sys.executable, "-I", script], cwd=cwd,
                                  capture_output=True, text=True, timeout=300)
            found = VERDICT.search(proc.stdout)
            if not found:
                check(f"3. Tests {pkg}", False, f"verdict introuvable (code {proc.returncode}) {proc.stderr[-300:]}")
                continue
            verdict, n_pass, n_fail = found.group(1), int(found.group(2)), int(found.group(3))
            total += n_pass
            ok = proc.returncode == 0 and verdict == "PASS GLOBAL" and n_fail == 0 and n_pass == expected
            check(f"3. Tests {pkg}", ok, f"{verdict} {n_pass}/{expected}, échecs {n_fail}")
    check("3. Total des tests structurels", total == 40, f"{total}/40")

    calls = [
        {"jsonrpc": "2.0", "id": 1, "method": "initialize",
         "params": {"protocolVersion": "2025-06-18", "capabilities": {}, "clientInfo": {"name": "keo-ci", "version": "1"}}},
        {"jsonrpc": "2.0", "id": 2, "method": "tools/list"},
        {"jsonrpc": "2.0", "id": 3, "method": "tools/call",
         "params": {"name": "keo_search", "arguments": {"query": "MS024 —", "path_contains": "keo-udvi-ebp.md"}}},
        {"jsonrpc": "2.0", "id": 4, "method": "tools/call",
         "params": {"name": "local_sha256", "arguments": {"path": f"{MASTER_ZIP}/{MASTER_PATH}", "expected": MASTER_NORM}}},
        {"jsonrpc": "2.0", "id": 5, "method": "tools/call",
         "params": {"name": "local_sha256", "arguments": {"path": "../../etc/passwd"}}},
    ]
    proc = subprocess.run([sys.executable, "-I", SERVER], input="\n".join(json.dumps(c) for c in calls) + "\n",
                          capture_output=True, text=True, timeout=120, cwd=ROOT)
    replies = {}
    for line in proc.stdout.splitlines():
        try:
            msg = json.loads(line)
        except json.JSONDecodeError:
            continue
        replies[msg.get("id")] = msg.get("result", {})

    def text(i):
        return replies.get(i, {}).get("content", [{}])[0].get("text", "")

    tools = sorted(t["name"] for t in replies.get(2, {}).get("tools", []))
    check("4a. MCP — outils annoncés",
          tools == ["keo_crisis_protocol", "keo_list", "keo_ms_fiche", "keo_psy_fiche",
                    "keo_read", "keo_search", "keo_status", "local_sha256"], ", ".join(tools))
    check("4b. MCP — keo_search trouve MS024", "keo-udvi-ebp.md:971:" in text(3), text(3).splitlines()[0] if text(3) else "aucune réponse")
    check("4c. MCP — local_sha256 correspond", "[RÉEL NATIF] correspond" in text(4), "empreinte normalisée du maître")
    check("4d. MCP — chemin hors dépôt refusé", replies.get(5, {}).get("isError") is True and "[BLOQUÉ]" in text(5), text(5))

    check_activation()
    check_mistral_noyau(master)

    n_ok = sum(results)
    print(f"\nBilan : {n_ok}/{len(results)} contrôles réussis.")
    return 0 if all(results) else 1


if __name__ == "__main__":
    sys.exit(main())
