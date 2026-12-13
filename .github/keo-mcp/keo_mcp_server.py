#!/usr/bin/env python3
"""Serveur MCP local KEO-UDVI-EBP (transport STDIO, bibliothèque standard uniquement).

Implémente le gabarit `integrations/mcp/server-manifest-template.json` du paquet
Plugins, sans copie extraite : les fichiers KEO sont lus directement dans le ZIP
d'archive du dépôt (aucun doublon).

Outils (lecture seule) :
  - keo_list        : liste les fichiers du ZIP d'archive (ZIP internes inclus).
  - keo_read        : lit un fichier texte du ZIP, par tranches.
  - local_sha256    : empreinte SHA-256 normalisée §7.2.1 d'un fichier du dépôt ou du ZIP.

Limites : aucun accès réseau, aucune écriture, chemins confinés au dépôt.
Un hash n'est ni un chiffrement ni une signature (§7.4).
"""
import hashlib
import io
import json
import os
import sys
import zipfile

PROTOCOL_VERSION = "2025-06-18"
REPO_ROOT = os.path.realpath(os.environ.get(
    "KEO_REPO_ROOT", os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..")))
ZIP_PATH = os.environ.get("KEO_ZIP", os.path.join(REPO_ROOT, "iZqojhNDhmHpdXZN.zip"))
MAX_CHARS = 60000
SHA_LINE = b"**SHA-256:**"

TOOLS = [
    {
        "name": "keo_list",
        "description": "Liste les fichiers du ZIP d'archive KEO (ZIP internes inclus). "
                       "Filtre optionnel par sous-chaîne.",
        "inputSchema": {"type": "object", "properties": {
            "contains": {"type": "string", "description": "Sous-chaîne à rechercher dans le chemin."}}},
        "annotations": {"readOnlyHint": True},
    },
    {
        "name": "keo_read",
        "description": "Lit un fichier texte du ZIP KEO. Chemin au format "
                       "'<zip-interne>.zip/<chemin>' tel que donné par keo_list.",
        "inputSchema": {"type": "object", "required": ["path"], "properties": {
            "path": {"type": "string"},
            "offset": {"type": "integer", "minimum": 0, "description": "Premier caractère (défaut 0)."},
            "limit": {"type": "integer", "minimum": 1, "maximum": MAX_CHARS}}},
        "annotations": {"readOnlyHint": True},
    },
    {
        "name": "local_sha256",
        "description": "Empreinte SHA-256 normalisée §7.2.1 (ligne '**SHA-256:**' exclue) et brute "
                       "d'un fichier du dépôt ou du ZIP KEO. Comparaison optionnelle.",
        "inputSchema": {"type": "object", "required": ["path"], "properties": {
            "path": {"type": "string", "description": "Chemin relatif au dépôt, ou chemin keo_list."},
            "expected": {"type": "string"}}},
        "annotations": {"readOnlyHint": True},
    },
]


class ToolError(Exception):
    pass


def _outer():
    if not os.path.isfile(ZIP_PATH):
        raise ToolError(f"[INDISPONIBLE ICI] ZIP absent : {os.path.basename(ZIP_PATH)}")
    return zipfile.ZipFile(ZIP_PATH)


def _entries():
    out = []
    with _outer() as z:
        for name in z.namelist():
            if name.endswith("/"):
                continue
            if name.lower().endswith(".zip"):
                with zipfile.ZipFile(io.BytesIO(z.read(name))) as inner:
                    out += [f"{name}/{n}" for n in inner.namelist() if not n.endswith("/")]
            else:
                out.append(name)
    return out


def _zip_bytes(path):
    with _outer() as z:
        names = set(z.namelist())
        if path in names:
            return z.read(path)
        head, sep, rest = path.partition(".zip/")
        if sep and head + ".zip" in names:
            with zipfile.ZipFile(io.BytesIO(z.read(head + ".zip"))) as inner:
                if rest in inner.namelist():
                    return inner.read(rest)
    raise ToolError(f"[INDISPONIBLE ICI] chemin absent du ZIP : {path}")


def _repo_bytes(path):
    full = os.path.realpath(os.path.join(REPO_ROOT, path))
    if not (full == REPO_ROOT or full.startswith(REPO_ROOT + os.sep)):
        raise ToolError("[BLOQUÉ] chemin hors du dépôt refusé (moindre privilège)")
    if not os.path.isfile(full):
        raise ToolError(f"[INDISPONIBLE ICI] fichier absent : {path}")
    with open(full, "rb") as f:
        return f.read()


def normalized_sha256(data):
    h = hashlib.sha256()
    for line in data.splitlines(keepends=True):
        if line.startswith(SHA_LINE):
            continue
        h.update(line if line.endswith(b"\n") else line + b"\n")
    return h.hexdigest()


def call_tool(name, args):
    if name == "keo_list":
        sub = args.get("contains", "")
        items = [e for e in _entries() if sub in e]
        return f"{len(items)} fichier(s) [RÉEL NATIF]\n" + "\n".join(items)
    if name == "keo_read":
        data = _zip_bytes(args["path"])
        try:
            text = data.decode("utf-8")
        except UnicodeDecodeError:
            raise ToolError("[INDISPONIBLE ICI] fichier binaire : utiliser local_sha256")
        off = int(args.get("offset", 0))
        lim = min(int(args.get("limit", MAX_CHARS)), MAX_CHARS)
        part = text[off:off + lim]
        end = off + len(part)
        more = f"\n[suite : offset={end}]" if end < len(text) else ""
        return f"[{args['path']} | caractères {off}-{end} sur {len(text)}]\n{part}{more}"
    if name == "local_sha256":
        path = args["path"]
        data = _zip_bytes(path) if ".zip/" in path else _repo_bytes(path)
        norm = normalized_sha256(data)
        lines = [f"fichier   : {path}",
                 f"octets    : {len(data)}",
                 f"normalisé : {norm}  (§7.2.1, ligne **SHA-256:** exclue)",
                 f"brut      : {hashlib.sha256(data).hexdigest()}"]
        exp = (args.get("expected") or "").strip().lower()
        if exp:
            ok = exp in (norm, hashlib.sha256(data).hexdigest())
            lines.append("comparaison : [RÉEL NATIF] correspond" if ok
                         else "comparaison : [ÉCHEC OBSERVÉ] divergence")
        lines.append("note : un hash n'est ni un chiffrement ni une signature (§7.4)")
        return "\n".join(lines)
    raise ToolError(f"outil inconnu : {name}")


def handle(msg):
    method, mid = msg.get("method"), msg.get("id")
    if mid is None:
        return None  # notification
    if method == "initialize":
        return {"protocolVersion": msg.get("params", {}).get("protocolVersion", PROTOCOL_VERSION),
                "capabilities": {"tools": {}},
                "serverInfo": {"name": "keo-local-mcp", "version": "15.7.4-1"}}
    if method == "ping":
        return {}
    if method == "tools/list":
        return {"tools": TOOLS}
    if method == "tools/call":
        p = msg.get("params", {})
        try:
            text, err = call_tool(p.get("name"), p.get("arguments") or {}), False
        except ToolError as e:
            text, err = str(e), True
        except (KeyError, ValueError, zipfile.BadZipFile) as e:
            text, err = f"[ÉCHEC OBSERVÉ] {type(e).__name__}: {e}", True
        return {"content": [{"type": "text", "text": text}], "isError": err}
    raise LookupError(method)


def main():
    for raw in sys.stdin:
        raw = raw.strip()
        if not raw:
            continue
        try:
            msg = json.loads(raw)
        except json.JSONDecodeError:
            reply = {"jsonrpc": "2.0", "id": None, "error": {"code": -32700, "message": "Parse error"}}
        else:
            try:
                result = handle(msg)
                if result is None:
                    continue
                reply = {"jsonrpc": "2.0", "id": msg.get("id"), "result": result}
            except LookupError as e:
                reply = {"jsonrpc": "2.0", "id": msg.get("id"),
                         "error": {"code": -32601, "message": f"Method not found: {e}"}}
        sys.stdout.write(json.dumps(reply, ensure_ascii=False) + "\n")
        sys.stdout.flush()


if __name__ == "__main__":
    main()
