"""Point d'accès MCP public de KEO-UDVI-EBP pour Vercel (HTTP, sans état, lecture seule).

Réutilise les outils du serveur local `.github/keo-mcp/keo_mcp_server.py` :
aucune fiche n'est recopiée, le ZIP d'archive du dépôt reste la seule source.
Aucune clé, aucune écriture, aucun appel sortant, aucun contenu de requête journalisé.
"""
import importlib.util
import json
import os
from http.server import BaseHTTPRequestHandler

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
os.environ.setdefault("KEO_REPO_ROOT", ROOT)
_spec = importlib.util.spec_from_file_location(
    "keo_mcp_server", os.path.join(ROOT, ".github", "keo-mcp", "keo_mcp_server.py"))
keo = importlib.util.module_from_spec(_spec)
_spec.loader.exec_module(keo)

MAX_BODY = 100_000
VERSIONS = ("2025-11-25", "2025-06-18", "2025-03-26", "2024-11-05")
INSTRUCTIONS = (
    "Accès en lecture seule à l'archive KEO-UDVI-EBP V15.9.2-FINALE. Commencer par keo_status ; "
    "keo_search avant de déclarer une fiche inconnue ; keo_crisis_protocol pour /505. "
    "Aucun diagnostic ni validation clinique ; ne remplace pas un professionnel.")


def _error(mid, code, message):
    return {"jsonrpc": "2.0", "id": mid, "error": {"code": code, "message": message}}


def repondre(msg):
    """Réponse JSON-RPC à un message, ou None pour une notification ou une réponse du client."""
    if not isinstance(msg, dict) or msg.get("jsonrpc") != "2.0":
        return _error(None, -32600, "Invalid Request")
    if not isinstance(msg.get("method"), str):
        return None if "result" in msg or "error" in msg else _error(msg.get("id"), -32600, "Invalid Request")
    if "id" not in msg:
        return None
    mid, params = msg["id"], msg.get("params") or {}
    if isinstance(mid, bool) or not isinstance(mid, (str, int)):
        return _error(None, -32600, "Invalid Request")
    if not isinstance(params, dict) or not isinstance(params.get("arguments") or {}, dict):
        return _error(mid, -32602, "Invalid params")
    if msg["method"] == "initialize":
        wanted = params.get("protocolVersion")
        return {"jsonrpc": "2.0", "id": mid, "result": {
            "protocolVersion": wanted if wanted in VERSIONS else VERSIONS[0],
            "capabilities": {"tools": {}},
            "serverInfo": {"name": "keo-udvi-ebp", "title": "KEO-UDVI-EBP — fiches", "version": "15.9.2-1"},
            "instructions": INSTRUCTIONS}}
    if msg["method"] == "tools/call":
        names = {t["name"] for t in keo.TOOLS}
        if params.get("name") not in names:
            return _error(mid, -32602, "Outil inconnu")
        # En ligne, seuls les fichiers de l'archive sont accessibles, pas ceux de l'hébergeur.
        path = (params.get("arguments") or {}).get("path")
        if params["name"] == "local_sha256" and ".zip/" not in str(path):
            return {"jsonrpc": "2.0", "id": mid, "result": {"isError": True, "content": [{
                "type": "text", "text": "[BLOQUÉ] chemin attendu : celui donné par keo_list"}]}}
    try:
        return {"jsonrpc": "2.0", "id": mid, "result": keo.handle({**msg, "params": params})}
    except LookupError:
        return _error(mid, -32601, "Method not found")
    except keo.InvalidParams as e:
        return _error(mid, -32602, f"Invalid params: {e}")
    except (TypeError, AttributeError):
        return _error(mid, -32602, "Invalid params")


class handler(BaseHTTPRequestHandler):
    def _send(self, status, body=None, extra=()):
        data = b"" if body is None else json.dumps(body, ensure_ascii=False).encode("utf-8")
        self.send_response(status)
        self.send_header("Access-Control-Allow-Origin", "*")
        self.send_header("Cache-Control", "no-store")
        self.send_header("X-Content-Type-Options", "nosniff")
        for key, value in extra:
            self.send_header(key, value)
        if body is not None:
            self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(data)))
        self.end_headers()
        self.wfile.write(data)

    def do_OPTIONS(self):
        self._send(204, extra=(
            ("Access-Control-Allow-Methods", "POST, OPTIONS"),
            ("Access-Control-Allow-Headers",
             "Content-Type, Accept, Authorization, Mcp-Session-Id, MCP-Protocol-Version"),
            ("Access-Control-Max-Age", "86400")))

    def do_GET(self):
        self._send(405, {"erreur": "Adresse réservée aux connecteurs MCP (POST). "
                                   "Dans une IA, ajoutez cette adresse comme connecteur personnalisé."},
                   (("Allow", "POST, OPTIONS"),))

    do_DELETE = do_GET

    def do_POST(self):
        try:
            size = int(self.headers.get("Content-Length") or 0)
        except ValueError:
            size = -1
        if size < 0:
            return self._send(400, _error(None, -32600, "Invalid Request"))
        if size > MAX_BODY:
            return self._send(413, _error(None, -32600, "Requête trop longue"))
        try:
            msg = json.loads(self.rfile.read(size).decode("utf-8"))
        except (ValueError, RecursionError):
            return self._send(400, _error(None, -32700, "Parse error"))
        reply = repondre(msg)
        if reply is None:
            return self._send(202)
        invalid = reply.get("error", {}).get("code") == -32600
        return self._send(400 if invalid else 200, reply)

    def log_message(self, *args):
        """Aucun journal applicatif."""
