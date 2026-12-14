#!/usr/bin/env python3
"""Serveur A2A KEO-UDVI-EBP (paquet 6 « plugins », brique A2A) — prototype local.

Application ASGI « app » (Starlette, fournie par a2a-sdk[http-server]) :

  Routes du protocole A2A (SDK officiel a2a-sdk 1.4.1) :
    GET  /.well-known/agent-card.json   Agent Card A2A
    POST /                              JSON-RPC A2A (SendMessage, GetTask…)

  Routes simples demandées :
    GET  /agent-card                    même Agent Card, en JSON
    POST /execute                       {"requete": "...", "territoire": "FR"}
    GET  /health                        état du serveur et de l'orchestrateur

Chaque requête est confiée à l'orchestrateur (orchestrator.py), qui interroge
le serveur MCP local keo-local et renvoie la réponse et la trace [KEO|LIVE].

Limites : aucun modèle d'IA appelé (routage par règles) ; aucune
authentification : à n'exposer qu'en local tant qu'une authentification
n'est pas ajoutée (gabarit : authentication_required_for_external_actions).

Lancement : uvicorn server:app --host 127.0.0.1 --port 8080
"""
import asyncio
import json
import logging
import os
import threading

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
from a2a.types import AgentCapabilities, AgentCard, AgentInterface, AgentProvider, AgentSkill

from orchestrator import Orchestrator

log = logging.getLogger("keo.a2a")
logging.basicConfig(level=logging.INFO, format="%(asctime)s %(name)s %(levelname)s %(message)s")

PUBLIC_URL = os.environ.get("KEO_A2A_URL", "http://127.0.0.1:8080/")
MAX_REQUETE = 4000

AGENT_CARD = AgentCard(
    name="keo-udvi-ebp-coordinator",
    description=("Agent KEO-UDVI-EBP V15.7.4-FINALE (prototype local) : routage méthodologique, "
                 "fiches PSY/MS lues dans le maître via MCP, orientation de crise non substitutive. "
                 "Aucun diagnostic, aucune prescription, aucun modèle d'IA appelé (routage par règles)."),
    version="0.1.0-local",
    supported_interfaces=[AgentInterface(url=PUBLIC_URL, protocol_binding="JSONRPC",
                                         protocol_version="1.0")],
    provider=AgentProvider(organization="KEO-UDVI-EBP (prototype)",
                           url="https://github.com/av974/KEO-UDVI-EBP-ARCHIVE"),
    capabilities=AgentCapabilities(streaming=False, push_notifications=False),
    default_input_modes=["text/plain"],
    default_output_modes=["text/plain"],
    skills=[
        AgentSkill(id="keo-routing", name="KEO routing",
                   description="Ordre de décision workflows/routing.md : risque, régime, fiche PSY/MS (§3, §5, §11).",
                   tags=["methodology", "safety-gates"], examples=["/psy004", "/ms024"]),
        AgentSkill(id="keo-crisis-orientation", name="KEO crisis orientation",
                   description=("Orientation rédactionnelle §8.3 / §22 (PSY003, PSY004) ; numéros donnés "
                                "seulement si le territoire est connu ; jamais une intervention réelle."),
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


def run_orchestrator(requete, territoire):
    o = orchestrator()
    with _orch_lock:  # un seul sous-processus MCP : appels sérialisés
        return o.handle(requete, territoire)


class KeoAgentExecutor(AgentExecutor):
    """Exécuteur A2A : texte du message → orchestrateur → message de réponse."""

    async def execute(self, context: RequestContext, event_queue: EventQueue) -> None:
        requete = context.get_user_input()[:MAX_REQUETE]
        territoire = (context.metadata or {}).get("territoire")
        res = await asyncio.to_thread(run_orchestrator, requete, territoire)
        log.info("A2A message/send : règle=%s fiches=%s", res["routage"]["regle"],
                 [f["id"] for f in res["fiches"]])
        text = res["reponse"] + "\n\n" + res["trace"]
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
    res = await asyncio.to_thread(run_orchestrator, requete, territoire)
    log.info("/execute : règle=%s fiches=%s appels_mcp=%d", res["routage"]["regle"],
             [f["id"] for f in res["fiches"]], len(res["mcp"]["appels"]))
    return JSONResponse(res)


async def health(_: Request):
    o = await asyncio.to_thread(orchestrator)
    return JSONResponse({"statut": "ok", "mcp": o.mcp.server_info, "outils": o.mcp.tools,
                         "maitre_conforme": o.master_ok,
                         "memoire_fiches_verifiees": o.memoire_fiches_verifiees,
                         "memoire_fiches_manquantes": o.memoire_manquantes})


handler = DefaultRequestHandlerV2(agent_executor=KeoAgentExecutor(), task_store=InMemoryTaskStore(),
                                  agent_card=AGENT_CARD)

app = Starlette(routes=[
    Route("/agent-card", agent_card, methods=["GET"]),
    Route("/execute", execute, methods=["POST"]),
    Route("/health", health, methods=["GET"]),
    *create_agent_card_routes(AGENT_CARD),
    *create_jsonrpc_routes(handler, rpc_url="/"),
])
