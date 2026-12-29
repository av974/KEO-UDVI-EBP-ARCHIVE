#!/usr/bin/env python3
"""Serveur MCP local KEO-UDVI-EBP (transport STDIO, bibliothèque standard uniquement).

Implémente le gabarit `integrations/mcp/server-manifest-template.json` du paquet
Plugins, sans copie extraite : les fichiers KEO sont lus directement dans le ZIP
d'archive du dépôt (aucun doublon).

Outils (lecture seule) :
  - keo_list        : liste les fichiers du ZIP d'archive (ZIP internes inclus).
  - keo_read        : lit un fichier texte du ZIP, par tranches (offset/limit, ou
                      cursor : nextCursor donné en première ligne de chaque réponse).
  - keo_search      : cherche un texte DANS le contenu des fichiers du ZIP
                      (ex. « MS024 ») et renvoie fichier + numéro de ligne.
  - local_sha256    : empreinte SHA-256 normalisée §7.2.1 d'un fichier du dépôt ou du ZIP.

Limites : aucun accès réseau, aucune écriture, chemins confinés au dépôt.
Un hash n'est ni un chiffrement ni une signature (§7.4).
"""
import base64
import hashlib
import io
import json
import os
import re
import sys
import zipfile

PROTOCOL_VERSION = "2025-06-18"
REPO_ROOT = os.path.realpath(os.environ.get(
    "KEO_REPO_ROOT", os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..")))
ZIP_PATH = os.environ.get("KEO_ZIP", os.path.join(REPO_ROOT, "iZqojhNDhmHpdXZN.zip"))
MAX_CHARS = 60000
CURSOR_PATTERN = r"^k1[A-Za-z0-9_-]{4,80}$"
SHA_LINE = b"**SHA-256:**"
MAX_RESULTS = 100
TEXT_EXT = (".md", ".txt", ".json", ".yaml", ".yml", ".py", ".csv", ".html", ".toml", ".sh")
MASTER_PATH = "KEO-UDVI-EBP_maitre-master.zip/KEO-UDVI-EBP_maitre-master/keo-udvi-ebp.md"

TOOLS = [
    {
        "name": "keo_list",
        "description": "Liste les fichiers du ZIP d'archive KEO (ZIP internes inclus). "
                       "Filtre optionnel par sous-chaîne.",
        "inputSchema": {"type": "object", "properties": {
            "contains": {"type": "string",
                         "description": "Sous-chaîne à rechercher dans le CHEMIN (insensible à la casse). "
                                        "Pour chercher dans le contenu, utiliser keo_search."}}},
        "annotations": {"readOnlyHint": True},
    },
    {
        "name": "keo_read",
        "description": "Lit un fichier texte du ZIP KEO, par tranches. Chemin au format "
                       "'<zip-interne>.zip/<chemin>' tel que donné par keo_list. La première ligne "
                       "de chaque réponse donne nextCursor : le renvoyer tel quel dans cursor pour "
                       "lire la tranche suivante, jusqu'à nextCursor=null.",
        "inputSchema": {"type": "object", "required": ["path"], "properties": {
            "path": {"type": "string"},
            "offset": {"type": "integer", "minimum": 0, "description": "Premier caractère (défaut 0)."},
            "limit": {"type": "integer", "minimum": 1, "maximum": MAX_CHARS},
            "cursor": {"type": "string", "pattern": r"^(k1[A-Za-z0-9_-]{4,80})?$",
                       "description": "nextCursor de la réponse précédente, tel quel. Pas avec offset."}}},
        "annotations": {"readOnlyHint": True},
    },
    {
        "name": "keo_search",
        "description": "Cherche un texte dans le CONTENU des fichiers texte du ZIP KEO "
                       "(insensible à la casse). Renvoie '<chemin>:<ligne>: extrait'. "
                       "Utiliser avant de déclarer une fiche /psyNNN ou /msNNN inconnue.",
        "inputSchema": {"type": "object", "required": ["query"], "properties": {
            "query": {"type": "string", "description": "Texte à chercher, ex. 'MS024'."},
            "path_contains": {"type": "string", "description": "Filtre optionnel sur le chemin."},
            "max_results": {"type": "integer", "minimum": 1, "maximum": MAX_RESULTS}}},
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
    *[
        {
            "name": f"keo_{kind.lower()}_fiche",
            "description": f"Retourne la fiche {kind} complète et les règles communes du maître §9.",
            "inputSchema": {"type": "object", "required": ["numero"], "properties": {
                "numero": {"type": "integer", "minimum": 1, "maximum": maximum}}},
            "annotations": {"readOnlyHint": True},
        }
        for kind, maximum in (("PSY", 30), ("MS", 60))
    ],
    {
        "name": "keo_crisis_protocol",
        "description": "Retourne le protocole de crise /505 du maître §8.3, sans ajout de numéros.",
        "inputSchema": {"type": "object", "properties": {}},
        "annotations": {"readOnlyHint": True},
    },
    {
        "name": "keo_status",
        "description": "Retourne les métadonnées et empreintes du maître, sans connaître l'état de l'hôte.",
        "inputSchema": {"type": "object", "properties": {}},
        "annotations": {"readOnlyHint": True},
    },
]


class ToolError(Exception):
    pass


class InvalidParams(Exception):
    """Paramètres invalides : erreur JSON-RPC -32602, et non résultat isError."""


def _path_tag(path):
    return hashlib.sha256(path.encode("utf-8")).hexdigest()[:8]


def _cursor_encode(path, offset, limit):
    """Curseur opaque : version, position, taille de tranche et marque du fichier."""
    payload = f"{offset}.{limit}.{_path_tag(path)}".encode("ascii")
    return "k1" + base64.urlsafe_b64encode(payload).decode("ascii").rstrip("=")


def _cursor_decode(cursor, path, total):
    if not isinstance(cursor, str) or not re.fullmatch(CURSOR_PATTERN, cursor):
        raise InvalidParams("[BLOQUÉ] cursor invalide : format inconnu")
    corps = cursor[2:]
    try:
        payload = base64.urlsafe_b64decode(corps + "=" * (-len(corps) % 4)).decode("ascii")
    except (ValueError, UnicodeDecodeError):
        raise InvalidParams("[BLOQUÉ] cursor invalide : format inconnu") from None
    m = re.fullmatch(r"(\d{1,9})\.(\d{1,6})\.([0-9a-f]{8})", payload)
    if not m:
        raise InvalidParams("[BLOQUÉ] cursor invalide : format inconnu")
    off, lim = int(m.group(1)), int(m.group(2))
    if m.group(3) != _path_tag(path):
        raise InvalidParams("[BLOQUÉ] cursor invalide : il appartient à un autre fichier")
    if not 0 <= off < total or not 1 <= lim <= MAX_CHARS:
        raise InvalidParams("[BLOQUÉ] cursor invalide : hors limites")
    return off, lim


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


def _text_files():
    """Fichiers texte du ZIP (ZIP internes inclus) : (chemin, texte)."""
    with _outer() as z:
        for name in z.namelist():
            if name.lower().endswith(".zip"):
                with zipfile.ZipFile(io.BytesIO(z.read(name))) as inner:
                    for n in inner.namelist():
                        if n.lower().endswith(TEXT_EXT):
                            yield f"{name}/{n}", inner.read(n)
            elif name.lower().endswith(TEXT_EXT):
                yield name, z.read(name)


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


def _master():
    try:
        return _zip_bytes(MASTER_PATH).decode("utf-8")
    except UnicodeDecodeError as e:
        raise ToolError(f"[ÉCHEC OBSERVÉ] maître non UTF-8 : {e}") from e


def _section(text, heading):
    matches = list(re.finditer(heading, text, re.MULTILINE))
    if len(matches) != 1:
        raise ToolError(f"[ÉCHEC OBSERVÉ] section attendue une fois, trouvée {len(matches)} fois")
    start = matches[0].start()
    following = re.search(r"^#{1,3} ", text[matches[0].end():], re.MULTILINE)
    if not following:
        raise ToolError("[ÉCHEC OBSERVÉ] fin de section introuvable")
    end = matches[0].end() + following.start()
    line = text.count("\n", 0, start) + 1
    return line, text[start:end].rstrip()


def _fiche(kind, numero):
    maximum = 30 if kind == "PSY" else 60
    if type(numero) is not int or not 1 <= numero <= maximum:
        raise ToolError(f"[BLOQUÉ] numero doit être un entier entre 1 et {maximum}")
    text = _master()
    line, fiche = _section(text, rf"^### {kind}{numero:03d} —[^\n]*$")
    common = re.search(r"^\*\*Règles communes:\*\*.*$", text, re.MULTILINE)
    if not common:
        raise ToolError("[ÉCHEC OBSERVÉ] règles communes §9 introuvables")
    common_line = text.count("\n", 0, common.start()) + 1
    return (f"Source : {MASTER_PATH}:{line} (§9)\n{fiche}\n\n"
            f"Source : {MASTER_PATH}:{common_line} (§9)\n{common.group()}")


def _read_page(args):
    """Une tranche de fichier. Première ligne : position et nextCursor ; dernière ligne,
    s'il reste du texte : « [suite : offset=N] », inchangée pour les clients existants.
    Tranche exacte = texte après la première ligne, moins ce suffixe « \\n[suite : offset=N] »."""
    path = args["path"]
    data = _zip_bytes(path)
    try:
        text = data.decode("utf-8")
    except UnicodeDecodeError:
        raise ToolError("[INDISPONIBLE ICI] fichier binaire : utiliser local_sha256")
    total = len(text)
    cursor = args.get("cursor")
    if cursor == "":
        cursor = None  # cursor vide = absent (premier appel) ; toute autre valeur est contrôlée
    if cursor is not None:
        if args.get("offset") is not None:
            raise InvalidParams("[BLOQUÉ] offset et cursor ne vont pas ensemble : renvoyer nextCursor seul")
        off, lim = _cursor_decode(cursor, path, total)
    else:
        off, lim = (int(args["offset"]) if args.get("offset") is not None else 0), MAX_CHARS
    if args.get("limit") is not None:
        lim = int(args["limit"])
    if off < 0:
        raise InvalidParams("[BLOQUÉ] offset doit être un entier positif ou nul")
    if lim < 1:
        raise InvalidParams(f"[BLOQUÉ] limit doit être un entier entre 1 et {MAX_CHARS}")
    lim = min(lim, MAX_CHARS)
    part = text[off:off + lim]
    end = off + len(part)
    if end < total:
        etat = f"nextCursor={_cursor_encode(path, end, lim)} (ou offset={end})"
        more = f"\n[suite : offset={end}]"
    else:
        etat, more = "nextCursor=null (fin du fichier)", ""
    return f"[{path} | caractères {off}-{end} sur {total} | {etat}]\n{part}{more}"


def call_tool(name, args):
    if name == "keo_list":
        sub = args.get("contains", "").lower()
        items = [e for e in _entries() if sub in e.lower()]
        return f"{len(items)} fichier(s) [RÉEL NATIF]\n" + "\n".join(items)
    if name == "keo_read":
        return _read_page(args)
    if name == "keo_search":
        query = str(args["query"]).strip()
        if not query:
            raise ToolError("[BLOQUÉ] requête vide")
        q = query.lower()
        flt = str(args.get("path_contains", "")).lower()
        cap = max(1, min(int(args.get("max_results", 20)), MAX_RESULTS))
        hits, total = [], 0
        seen = set()
        for path, data in _text_files():
            if flt and flt not in path.lower():
                continue
            digest = hashlib.sha256(data).digest()
            if digest in seen:  # copie identique d'un fichier déjà lu (maître inclus dans plusieurs paquets)
                continue
            seen.add(digest)
            try:
                text = data.decode("utf-8")
            except UnicodeDecodeError:
                continue
            for i, line in enumerate(text.splitlines(), 1):
                if q in line.lower():
                    total += 1
                    if len(hits) < cap:
                        hits.append(f"{path}:{i}: {line.strip()[:240]}")
        head = f"{total} occurrence(s) de « {query} » [RÉEL NATIF]"
        if total > len(hits):
            head += f" — {len(hits)} affichée(s), augmenter max_results ou filtrer path_contains"
        return head + ("\n" + "\n".join(hits) if hits else "")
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
    if name in ("keo_psy_fiche", "keo_ms_fiche"):
        return _fiche("PSY" if name == "keo_psy_fiche" else "MS", args.get("numero"))
    if name == "keo_crisis_protocol":
        line, section = _section(_master(), r"^### §8\.3 — Crise \(`/505`\)$")
        return f"Source : {MASTER_PATH}:{line} (§8.3)\n{section}"
    if name == "keo_status":
        data = _zip_bytes(MASTER_PATH)
        try:
            text = data.decode("utf-8")
        except UnicodeDecodeError as e:
            raise ToolError(f"[ÉCHEC OBSERVÉ] maître non UTF-8 : {e}") from e
        version = re.search(r"^\*\*Version:\*\* (.+)$", text, re.MULTILINE)
        declared = re.search(r"^\*\*SHA-256:\*\* `([0-9a-f]{64})`$", text, re.MULTILINE)
        if not version or not declared:
            raise ToolError("[ÉCHEC OBSERVÉ] version ou SHA-256 déclaré introuvable dans le maître")
        normalized = normalized_sha256(data)
        if normalized != declared.group(1):
            raise ToolError(f"[ÉCHEC OBSERVÉ] SHA-256 normalisé différent de l'en-tête : "
                            f"calculé={normalized}, déclaré={declared.group(1)}")
        return (f"Source : {MASTER_PATH}\nVersion : {version.group(1)}\n"
                f"SHA-256 normalisé calculé : {normalized}\n"
                f"SHA-256 brut calculé : {hashlib.sha256(data).hexdigest()}\n"
                "Limites : lecture seule ; pas d'activation ni d'accès à l'état de la conversation ; "
                "aucune validation clinique ni certification établie.")
    raise ToolError(f"outil inconnu : {name}")


def handle(msg):
    method, mid = msg.get("method"), msg.get("id")
    if mid is None:
        return None  # notification
    if method == "initialize":
        return {"protocolVersion": msg.get("params", {}).get("protocolVersion", PROTOCOL_VERSION),
                "capabilities": {"tools": {}},
                "serverInfo": {"name": "keo-local-mcp", "version": "15.9.2-1"}}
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
            except InvalidParams as e:
                reply = {"jsonrpc": "2.0", "id": msg.get("id"),
                         "error": {"code": -32602, "message": f"Invalid params: {e}"}}
        sys.stdout.write(json.dumps(reply, ensure_ascii=False) + "\n")
        sys.stdout.flush()


if __name__ == "__main__":
    main()
