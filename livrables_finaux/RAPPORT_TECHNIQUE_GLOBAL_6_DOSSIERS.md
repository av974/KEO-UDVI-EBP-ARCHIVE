# Rapport technique global — les 6 dossiers KEO-UDVI-EBP V15.9.0-FINALE

- **Date :** 2026-12-14
- **Dépôt :** `av974/KEO-UDVI-EBP-ARCHIVE`
- **Source unique :** `iZqojhNDhmHpdXZN.zip`, reconstruit le 2026-12-14 pour V15.9.0-FINALE et non extrait dans le dépôt : 1 446 496 octets, SHA-256 `85f9ce812388e1007f6c6178e2c864e4fe2646d4a786fba64eda0aa9920e5e4b`, vérifié avant et après le test de bout en bout.
- **Maître :** `keo-udvi-ebp.md` V15.9.0-FINALE, 188 765 octets, 1 961 lignes. Empreinte normalisée §7.2.1 : `250e3e10c945d9c9746d29c6327b8c3d42859094745657e9cf4c69b040119a36` ; brute `859b4e1110a772dba8bbac5143b9f026b3bb18c0c3f782a3e56727a97227e162`. Corrections : `CORRECTIONS-2026-12-14.md` (V15.8.0) et `CORRECTIONS-2026-12-14-V15.9.0.md` (V15.9.0) du paquet maître.

## Définition des statuts

| Statut | Signification |
|---|---|
| `[OPÉRATIONNEL]` | Exécuté dans une chaîne réelle, avec un résultat observé et rejouable par un test automatique |
| `[TESTÉ]` | Contenu réel et tests réussis, mais pas exécuté comme composant actif dans une chaîne |
| `[GABARIT SEULEMENT]` | Modèle ou documentation, sans rien d'exécutable |

## Synthèse

| # | Dossier (paquet du ZIP) | Statut | Preuve |
|---|---|---|---|
| 1 | Maître `keo-udvi-ebp.md` | **[OPÉRATIONNEL]** | Empreinte vérifiée à chaque CI ; fiches PSY/MS lues par le MCP pendant le test de bout en bout ; utilisé par l'agent Copilot |
| 2 | Skill (`keo-skill-competence-skills`) | **[TESTÉ]** | 14/14 tests de structure (CI) ; non chargé comme compétence sur une plateforme |
| 3 | Instructions personnalisées (`keo-custom-instructions-…`) | **[TESTÉ]** | 6/6 contrôles de longueur (CI) ; l'adaptation Copilot du dépôt (`.github/copilot-instructions.md`) est active dans les sessions Copilot observées |
| 4 | Mémoire / connaissances (`keo-memoire-knowledge-connaissances`) | **[TESTÉ]** | Le catalogue PSY/MS est lu par MCP au démarrage de l'orchestrateur ; contrôle de cohérence dans le test de bout en bout (8/8 fiches routées présentes) ; non chargé dans une mémoire de plateforme |
| 5 | Orchestration (`keo-agent-orchestration-workflows-agents`) | **[OPÉRATIONNEL]** (prototype local) | `deploiement_A2A/orchestrator.py` applique `workflows/routing.md` ; tests du paquet 10/10 ; test de bout en bout 34/34 |
| 6 | Plugins (`keo-plugins-briques-plugins`) | **Mixte** (détail ci-dessous) | Tests de structure du paquet 10/10 (CI) |

### Détail du dossier 6 (plugins)

| Brique | Statut | Preuve |
|---|---|---|
| MCP (`integrations/mcp`) | **[OPÉRATIONNEL]** | Serveur `.github/keo-mcp/keo_mcp_server.py`, 8 outils depuis la PR #4 (`keo_list`, `keo_search`, `keo_read`, `local_sha256`, `keo_psy_fiche`, `keo_ms_fiche`, `keo_crisis_protocol`, `keo_status`), appelé par l'orchestrateur ; contrôles CI 4a–4d et 8 tests unitaires (`test_keo_mcp_server.py`) ; appelé nativement par l'agent cloud Copilot le 14/12/2026 (20:09) |
| A2A (`integrations/a2a`) | **[OPÉRATIONNEL]** (local, prêt à déployer, non déployé) | `deploiement_A2A/server.py` (a2a-sdk 1.4.1) : Agent Card, JSON-RPC A2A, `/agent-card`, `/execute` ; clé Bearer et limitation de débit ; testé avec le client A2A officiel ; image Docker construite et testée en CI |
| Vérification d'empreinte (`integrations/hash-verification`) | **[TESTÉ]** | `sha256_check.sh` est exécuté par les tests du paquet (syntaxe puis calcul sur une copie du maître), dans la CI ; même fonction dans l'outil MCP `local_sha256` |
| Recherche web (`integrations/web-research`) | **[GABARIT SEULEMENT]** | Aucun code. La vérification des sources passe par le workflow `sources-web-keo.yml`, qui est distinct de ce gabarit |
| Traitement de fichiers (`integrations/file-processing`) | **[GABARIT SEULEMENT]** | Aucun code |

## Architecture testée

```
client HTTP / client A2A officiel
        │  POST /execute  ·  JSON-RPC SendMessage (A2A 1.0)  ·  Authorization: Bearer <clé>
        ▼
deploiement_A2A/server.py ──── Agent Card : /agent-card, /.well-known/agent-card.json
        │  appel Python (thread)
        ▼
deploiement_A2A/orchestrator.py ── routage : risque → régime → fiche (routing.md)
        │                         └─ option : rédaction STANDARD par Claude (API Messages, SDK anthropic)
        │  JSON-RPC 2.0 sur STDIO (sous-processus)
        ▼
.github/keo-mcp/keo_mcp_server.py ── keo_search / keo_read / local_sha256 (+ 5 autres outils)
        │  lecture directe, sans extraction
        ▼
iZqojhNDhmHpdXZN.zip ── maître (fiches PSY/MS), SYSTEM_INSTRUCTIONS.md, routing.md, catalogue mémoire
```

## Test de bout en bout (`deploiement_A2A/test_global_e2e.py`)

- **Passage sur V15.9.0-FINALE (2026-12-14) :** 34/34 en local, journal brut dans `deploiement_A2A/RESULTATS_E2E_2026-12-14_V15.9.0.log`. Vérificateur du dépôt (`verifier_keo.py`) : 12/12, dont les 40 tests structurels des paquets ; 14/14 après la PR #4 (contrôles 2c octets et 2d lignes ajoutés), CI de `main` réussie (run 49327768752) ; 19/19 après l'ajout des contrôles d'activation 5a–5e (`AGENTS.md`, `CLAUDE.md`, `.mcp.json`, sous-agent et compétence Claude Code) ; 20/20 avec le contrôle 5f (six rôles d'orchestration §12.3 en sous-agents) ; 21/21 avec le contrôle 5g (noyau §1 des agents Mistral identique au maître) ; 22/22 avec le contrôle 5h (rôles Copilot identiques aux rôles Claude Code).
- **Passage sur V15.8.0-FINALE (2026-12-14) :** 34/34 en local, journal brut dans `deploiement_A2A/RESULTATS_E2E_2026-12-14_V15.8.0.log`.
- **Version 0.2 (authentification et rédacteur IA, maître V15.7.4) :** 34/34 en local, journal brut dans `deploiement_A2A/RESULTATS_E2E_2026-12-14_v0.2.log`. Le test vérifie aussi l'image Docker en CI (refus de démarrer sans clé, 401 sans clé, réponse PSY004 avec clé).
- **Version 0.1 :** 19/19 en local (`deploiement_A2A/RESULTATS_E2E_2026-12-14.log`) et en CI (run 49244335019).

| Contrôle | Résultat |
|---|---|
| Serveur et orchestrateur prêts ; maître conforme | PASS |
| MCP keo-local : 8 outils (4 avant la PR #4) | PASS |
| Paquet mémoire : catalogue cohérent avec les fiches routées | PASS |
| `/agent-card` et `/.well-known/agent-card.json` | PASS |
| « J'ai des idées noires, aide-moi » (FR) : HTTP 200, règle « confidence suicidaire », régime URGENCE | PASS |
| Fiche PSY004 lue dans le maître (ligne 694) par `keo_search` | PASS |
| Réponse : question sur le danger, 15/112, 3114, personne de confiance ; trace `[KEO\|LIVE]` avec `tool_mode=REAL` | PASS |
| Territoire inconnu : aucun numéro transposé (§22) | PASS |
| `/ms024` → MS024 ; `/psy999` → `ID INCONNU` ; requête vide → 400 | PASS |
| Protocole A2A (client officiel, JSON-RPC, avec clé) : réponse et trace PSY004 | PASS |
| Authentification : sans clé ou mauvaise clé → 401 (`/execute` et JSON-RPC) ; `/health` et Agent Card publics ; schéma Bearer déclaré dans l'Agent Card | PASS |
| Limitation de débit : au-delà de la limite par minute → 429 | PASS |
| `KEO_REQUIRE_AUTH=1` sans clé → démarrage refusé | PASS |
| Rédacteur IA (faux serveur Messages API local) : URGENCE jamais transmise au modèle ; STANDARD → un appel avec `claude-opus-5-5`, consignes KEO, fiche transmise, repli serveur `fallbacks=default` ; texte inséré entre les lignes 8.7 et 8.22 ; trace `llm=claude-opus-5-5` | PASS |
| API Messages en panne (500) → réponse par gabarit, trace `llm=REPLI gabarit (erreur API 500)` | PASS |
| Garde AIPD : `KEO_LLM=anthropic` sans `KEO_LLM_DONNEES_AUTORISEES=1` → modèle bloqué | PASS |
| ZIP inchangé (SHA-256) | PASS |

**Contre-épreuve :** si le serveur MCP est rendu indisponible (`KEO_MCP_SERVER` pointé vers un chemin absent), le test échoue (code 1, `[INDISPONIBLE ICI] serveur MCP absent`). Il détecte donc une chaîne cassée.

## Dépendances

`deploiement_A2A/requirements.txt` :

- `a2a-sdk[http-server]==1.4.1`
- `uvicorn==0.56.0`
- `httpx==0.29.0`
- `anthropic==2.20.0` (SDK officiel de l'API Claude ; utilisé seulement si le rédacteur IA est activé)

Installées et testées sous Python 3.13 (local) et 3.12 (CI). FastAPI n'est pas nécessaire : le SDK A2A fournit Starlette. Le serveur MCP n'utilise que la bibliothèque standard ; l'orchestrateur aussi, sauf l'option rédacteur IA.

## Limites

1. **Routage sans modèle d'IA ; rédaction par modèle facultative et non essayée avec un vrai modèle.**
   - L'orchestrateur est un routeur à mots-clés : il peut manquer une détresse formulée autrement.
   - Ce n'est pas un outil de détection clinique et il ne remplace jamais un humain.
   - Par défaut, les réponses sont assemblées à partir de modèles de texte conformes aux fiches.
   - Le rédacteur IA (Claude, régime STANDARD seulement) n'a été essayé qu'avec un faux serveur local : aucun appel au vrai service, faute de clé API. La qualité des textes produits par le vrai modèle n'est donc pas évaluée ; elle devra l'être et être relue par la référente clinique avant tout usage.
2. **`MONO_IA` uniquement.** Les rôles d'orchestration multi-IA (§12.3) ne sont pas exécutés : `MULTI_IA_RÉEL` n'est pas atteint.
3. **Non déployé.**
   - Il n'y a ni hébergement, ni URL publique, ni HTTPS : ces choix restent à faire (voir `A2A_ET_CLOUD_SETUP.md`).
   - L'authentification par clé et la limitation de débit sont en place ; l'image Docker refuse de démarrer sans clé. Les compteurs de débit sont en mémoire, propres à un seul processus.
   - Le gabarit `agent-card-template.json` du ZIP garde `TEMPLATE_ONLY_NOT_RUNNING` ; c'est l'Agent Card du serveur du dépôt qui décrit le prototype.
4. **Données.** Aucune donnée personnelle ne doit transiter par ce prototype avant les conditions §13.2 (AIPD, actes signés).
5. **Validation.** Aucune validation clinique, aucune affiliation revendiquée.
