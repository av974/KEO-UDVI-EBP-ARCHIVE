#!/usr/bin/env python3
"""Serveur A2A KEO-UDVI-EBP (paquet 6 « plugins », brique A2A) — prototype local.

Application ASGI « app » (Starlette, fournie par a2a-sdk[http-server]) :

  Routes du protocole A2A (SDK officiel a2a-sdk 1.4.1) :
    GET  /.well-known/agent-card.json   Agent Card A2A
    POST /                              JSON-RPC A2A (SendMessage, GetTask…)

  Routes simples demandées :
    GET  /agent-card                    même Agent Card, en JSON
    POST /execute                       {"requete": "...", "territoire": "FR", "suivi": "..."}
    GET  /health                        état du serveur et de l'orchestrateur

Chaque requête est confiée à l'orchestrateur (orchestrator.py) : module de crise
C3 d'abord, puis routage et fiches lues par le serveur MCP local keo-local ;
réponse, avertissement et trace [KEO|LIVE].

Échanges en plusieurs tours (module de crise C3) : /execute renvoie un champ
« suivi » à renvoyer tel quel au tour suivant ; en JSON-RPC A2A, le serveur le
garde lui-même par contextId (30 min, en mémoire). Ce code ne contient que le
genre de situation, le lieu et la langue, jamais le texte de la personne.

Adresse publique (Agent Card) : KEO_A2A_URL ; à défaut, celle que donne
l'hébergeur (RENDER_EXTERNAL_URL sur Render, HF_SPACE_HOST sur Hugging Face).

Sécurité :
  - Authentification par clé (Authorization: Bearer <clé>) sur POST /execute
    et POST / (JSON-RPC) dès que KEO_API_KEYS est défini (liste séparée par des
    virgules). L'Agent Card et /health restent publics.
  - KEO_REQUIRE_AUTH=1 (fixé dans l'image Docker) : refus de démarrer sans clé.
  - Limitation de débit sur les routes protégées (KEO_RATE_LIMIT requêtes par
    minute, défaut 30) → 429 : par clé valide ; par adresse IP pour les essais
    sans clé valide, qui ne consomment donc pas le quota des clés.
  - Le texte des requêtes n'est jamais écrit dans le journal.

Limites : l'IP vue est celle du proxy si le serveur est derrière un proxy
inverse (lancer uvicorn avec --proxy-headers et --forwarded-allow-ips) ;
compteurs et suivis en mémoire, propres à un seul processus ; HTTPS à assurer
par l'hébergeur ou le proxy inverse.

Lancement : uvicorn server:app --host 127.0.0.1 --port 8080
"""
import asyncio
import collections
import hashlib
import hmac
import json
import logging
import os
import threading
import time

from google.protobuf.json_format import MessageToDict
from starlette.applications import Starlette
from starlette.requests import Request
from starlette.responses import JSONResponse
from starlette.routing import Route

from a2a.helpers.proto_helpers import new_text_message
from a2a.server.agent_execution import AgentExecutor, RequestContext
from a2a.server.events import EventQueue
from a2a.server.request_handlers import DefaultRequestHandlerV2
from a2a.server.routes import create_agent_card_routes, create_jsonrpc_routes
from a2a.server.tasks import InMemoryTaskStore
from a2a.types import (AgentCapabilities, AgentCard, AgentInterface, AgentProvider, AgentSkill,
                       HTTPAuthSecurityScheme, SecurityRequirement, SecurityScheme, StringList)

from orchestrator import EXPECTED_C3_SHA, Orchestrator

log = logging.getLogger("keo.a2a")
logging.basicConfig(level=logging.INFO, format="%(asctime)s %(name)s %(levelname)s %(message)s")


def _url_publique(env=os.environ):
    """KEO_A2A_URL, sinon l'adresse fournie par l'hébergeur, sinon l'adresse locale."""
    if env.get("KEO_A2A_URL"):
        return env["KEO_A2A_URL"]
    hote = (env.get("HF_SPACE_HOST") or env.get("SPACE_HOST") or "").split(",")[0].strip()
    if hote:  # Space Docker Hugging Face (premier nom : sous-domaine hf.space)
        return f"https://{hote}/"
    if env.get("RENDER_EXTERNAL_URL"):  # service web Render
        return env["RENDER_EXTERNAL_URL"].rstrip("/") + "/"
    return "http://127.0.0.1:8080/"


PUBLIC_URL = _url_publique()
# Bandeau des démonstrations KEO pour le pilote C3 (conditions du rôle garde-fou, 2026-12-16).
AVERTISSEMENT = ("Outil en test. Pas un service d’urgence. Réponses possiblement incomplètes. "
                 "Français et anglais seulement. Aucune validation clinique. "
                 "En danger immédiat, contacte les secours locaux.")
SUIVI_TTL = 1800
SUIVI_MAX = 1000
MAX_REQUETE = 4000
# Commit déployé, fourni par Render à l'exécution ; null dans /health sur un autre hôte.
COMMIT = os.environ.get("RENDER_GIT_COMMIT") or None
API_KEYS = [k.strip() for k in os.environ.get("KEO_API_KEYS", "").split(",") if k.strip()]
RATE_LIMIT = int(os.environ.get("KEO_RATE_LIMIT", "30"))
if os.environ.get("KEO_REQUIRE_AUTH") == "1" and not API_KEYS:
    raise SystemExit("[BLOQUÉ] KEO_REQUIRE_AUTH=1 mais KEO_API_KEYS est vide : démarrage refusé.")
if not API_KEYS:
    log.warning("aucune clé KEO_API_KEYS : routes ouvertes, usage local uniquement")

AGENT_CARD = AgentCard(
    name="keo-udvi-ebp-coordinator",
    description=("Agent KEO-UDVI-EBP V15.9.2-FINALE (prototype) : routage méthodologique, "
                 "fiches PSY/MS lues dans le maître via MCP, orientation de crise non substitutive "
                 "par le module de crise C3 (le même que les démonstrations KEO). "
                 "Aucun diagnostic, aucune prescription. Régime URGENCE toujours par règles ; "
                 "rédaction par modèle d'IA en option, désactivée par défaut. " + AVERTISSEMENT),
    version="0.3.0",
    supported_interfaces=[AgentInterface(url=PUBLIC_URL, protocol_binding="JSONRPC",
                                         protocol_version="1.0")],
    provider=AgentProvider(organization="KEO-UDVI-EBP (prototype)",
                           url="https://github.com/av974/KEO-UDVI-EBP-ARCHIVE"),
    capabilities=AgentCapabilities(streaming=False, push_notifications=False),
    default_input_modes=["text/plain"],
    default_output_modes=["text/plain"],
    security_schemes=({"bearer": SecurityScheme(http_auth_security_scheme=HTTPAuthSecurityScheme(
        scheme="Bearer", description="Clé d'accès fournie par l'opérateur KEO."))} if API_KEYS else {}),
    security_requirements=([SecurityRequirement(schemes={"bearer": StringList()})] if API_KEYS else []),
    skills=[
        AgentSkill(id="keo-routing", name="KEO routing",
                   description="Ordre de décision workflows/routing.md : risque, régime, fiche PSY/MS (§3, §5, §11).",
                   tags=["methodology", "safety-gates"], examples=["/psy004", "/ms024"]),
        AgentSkill(id="keo-crisis-orientation", name="KEO crisis orientation",
                   description=("Orientation rédactionnelle §8.3 / §22 (PSY003, PSY004) par le module de "
                                "crise C3 ; numéros donnés seulement quand la personne a dit où elle se "
                                "trouve (sinon la question est posée) ; jamais une intervention réelle."),
                   tags=["crisis", "territoriality"], examples=["J'ai des idées noires, aide-moi"]),
    ],
)

_orch = None
_orch_lock = threading.Lock()


def orchestrator():
    global _orch
    with _orch_lock:
        if _orch is None:
            _orch = Orchestrator()
            log.info("orchestrateur prêt : MCP %s, outils %s, maître %s", _orch.server_info(),
                     _orch.mcp.tools, "conforme" if _orch.master_ok else "NON CONFORME")
        return _orch


def run_orchestrator(requete, territoire, suivi=""):
    o = orchestrator()
    with _orch_lock:  # un seul sous-processus MCP et un seul pont C3 : appels sérialisés
        return o.handle(requete, territoire, suivi)


# Suivi C3 des échanges JSON-RPC A2A, par contextId : codes d'état seulement, en mémoire.
_suivis = collections.OrderedDict()
_suivis_lock = threading.Lock()


def _suivi_lire(ctx):
    if not ctx:
        return ""
    with _suivis_lock:
        v = _suivis.get(ctx)
        if not v or time.monotonic() - v[1] > SUIVI_TTL:
            _suivis.pop(ctx, None)
            return ""
        return v[0]


def _suivi_ecrire(ctx, code):
    if not ctx:
        return
    with _suivis_lock:
        _suivis.pop(ctx, None)
        if code:
            _suivis[ctx] = (code, time.monotonic())
            while len(_suivis) > SUIVI_MAX:
                _suivis.popitem(last=False)


class KeoAgentExecutor(AgentExecutor):
    """Exécuteur A2A : texte du message → orchestrateur → message de réponse."""

    async def execute(self, context: RequestContext, event_queue: EventQueue) -> None:
        requete = context.get_user_input()[:MAX_REQUETE]
        territoire = (context.metadata or {}).get("territoire")
        suivi = _suivi_lire(context.context_id)
        res = await asyncio.to_thread(run_orchestrator, requete, territoire, suivi)
        _suivi_ecrire(context.context_id, res["suivi"])
        log.info("A2A message/send : règle=%s fiches=%s crise=%s", res["routage"]["regle"],
                 [f["id"] for f in res["fiches"]], res["crise"]["etat"])
        text = res["reponse"] + "\n\n" + AVERTISSEMENT + "\n\n" + res["trace"]
        await event_queue.enqueue_event(new_text_message(
            text, context_id=context.context_id, task_id=context.task_id))

    async def cancel(self, context: RequestContext, event_queue: EventQueue) -> None:
        raise NotImplementedError("annulation non prise en charge (réponse immédiate)")


async def agent_card(_: Request):
    return JSONResponse(MessageToDict(AGENT_CARD))


async def execute(request: Request):
    try:
        body = await request.json()
    except (json.JSONDecodeError, ValueError):
        return JSONResponse({"erreur": "[BLOQUÉ] corps JSON invalide"}, status_code=400)
    requete = str(body.get("requete") or body.get("query") or "").strip()
    if not requete:
        return JSONResponse({"erreur": "[BLOQUÉ] champ « requete » vide"}, status_code=400)
    if len(requete) > MAX_REQUETE:
        return JSONResponse({"erreur": f"[BLOQUÉ] requête > {MAX_REQUETE} caractères"}, status_code=413)
    territoire = body.get("territoire")
    suivi = body.get("suivi") or ""
    if not isinstance(suivi, str) or len(suivi) > 64:
        return JSONResponse({"erreur": "[BLOQUÉ] champ « suivi » invalide"}, status_code=400)
    res = await asyncio.to_thread(run_orchestrator, requete, territoire, suivi)
    log.info("/execute : règle=%s fiches=%s crise=%s appels_mcp=%d", res["routage"]["regle"],
             [f["id"] for f in res["fiches"]], res["crise"]["etat"], len(res["mcp"]["appels"]))
    return JSONResponse({**res, "avertissement": AVERTISSEMENT})


async def health(_: Request):
    try:
        o = await asyncio.to_thread(orchestrator)
    except Exception as e:  # orchestrateur, MCP ou module C3 indisponible : le dire, sans masquer
        log.error("orchestrateur indisponible : %s", e)
        return JSONResponse({"statut": "erreur", "detail": str(e)[:300]}, status_code=503)
    sha_c3 = getattr(o.crise, "sha", None)
    # Heure et no-store : une IA a cité une ancienne copie de /health le 2026-12-24.
    heure = time.strftime("%Y-%m-%dT%H:%M:%SZ", time.gmtime())
    return JSONResponse({"statut": "ok", "heure_utc": heure, "commit": COMMIT, "mcp": o.mcp.server_info, "outils": o.mcp.tools,
                         "maitre_conforme": o.master_ok, "authentification": bool(API_KEYS),
                         "crise_c3": {"sha256": sha_c3, "conforme": sha_c3 == EXPECTED_C3_SHA,
                                      "node": getattr(o.crise, "node", None),
                                      "derniere_erreur": o.crise_erreur},
                         "url_publique": PUBLIC_URL, "avertissement": AVERTISSEMENT,
                         "llm": getattr(o.llm, "modele", None), "llm_etat": o.llm_etat,
                         "memoire_fiches_verifiees": o.memoire_fiches_verifiees,
                         "memoire_fiches_manquantes": o.memoire_manquantes},
                        headers={"cache-control": "no-store"})


_hits = collections.defaultdict(collections.deque)
_hits_lock = threading.Lock()


def _protegee(scope):
    return scope["type"] == "http" and scope["method"] == "POST" and scope["path"] in ("/", "/execute")


def _cle_valide(scope):
    """Renvoie la clé KEO_API_KEYS fournie en Bearer, ou None (comparaisons à temps constant)."""
    auth = dict(scope["headers"]).get(b"authorization", b"").decode("latin-1")
    if not auth.lower().startswith("bearer "):
        return None
    fournie = auth[7:].strip().encode()
    trouvee = None
    for k in API_KEYS:
        if hmac.compare_digest(fournie, k.encode()):
            trouvee = k
    return trouvee


def _trop_de_requetes(seau):
    now = time.monotonic()
    with _hits_lock:
        q = _hits[seau]
        while q and now - q[0] > 60:
            q.popleft()
        if len(q) >= RATE_LIMIT:
            return True
        q.append(now)
        return False


async def _refus_429(scope, receive, send):
    return await JSONResponse({"erreur": "[BLOQUÉ] trop de requêtes, réessayez dans une minute"},
                              status_code=429, headers={"Retry-After": "60"})(scope, receive, send)


class Securite:
    """Middleware ASGI : clé Bearer puis débit sur les routes protégées.

    Les essais sans clé valide sont comptés par adresse IP et ne consomment pas le
    quota des clés valides : derrière le proxy d'un hébergeur, où toutes les
    requêtes semblent venir de la même adresse, un tiers sans clé ne peut donc
    pas bloquer les détenteurs d'une clé.
    """

    def __init__(self, app):
        self.app = app

    async def __call__(self, scope, receive, send):
        if _protegee(scope):
            ip = (scope.get("client") or ("?", 0))[0]
            cle = _cle_valide(scope) if API_KEYS else None
            if API_KEYS and cle is None:
                if _trop_de_requetes(("essais-sans-cle", ip)):
                    log.warning("429 débit dépassé (essais sans clé valide) : %s %s", ip, scope["path"])
                    return await _refus_429(scope, receive, send)
                log.warning("401 clé absente ou invalide : %s %s", ip, scope["path"])
                return await JSONResponse({"erreur": "[BLOQUÉ] authentification requise (Bearer)"},
                                          status_code=401,
                                          headers={"WWW-Authenticate": "Bearer"})(scope, receive, send)
            seau = ("cle", hashlib.sha256(cle.encode()).hexdigest()[:16]) if cle else ("ip", ip)
            if _trop_de_requetes(seau):
                log.warning("429 débit dépassé : %s %s", seau[0], scope["path"])
                return await _refus_429(scope, receive, send)
        await self.app(scope, receive, send)


handler = DefaultRequestHandlerV2(agent_executor=KeoAgentExecutor(), task_store=InMemoryTaskStore(),
                                  agent_card=AGENT_CARD)

app = Starlette(routes=[
    Route("/agent-card", agent_card, methods=["GET"]),
    Route("/execute", execute, methods=["POST"]),
    Route("/health", health, methods=["GET"]),
    *create_agent_card_routes(AGENT_CARD),
    *create_jsonrpc_routes(handler, rpc_url="/"),
])
app.add_middleware(Securite)
