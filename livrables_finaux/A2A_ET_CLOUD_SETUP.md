# Guide — test cloud de l'agent Copilot et hébergement A2A

> Complète, sans les répéter, les documents déjà présents dans l'archive :
> `keo-plugins-briques-plugins.zip/…/integrations/a2a/README.md` (contrat §12.3) et `agent-card-template.json`.
> Lecture possible via le serveur MCP : `keo_read` avec ces chemins.

---

## Partie 1 — Test cloud de l'agent Copilot `keo-udvi-ebp` (à faire en premier)

**But :** confirmer que l'agent cloud démarre le serveur MCP déclaré dans `.github/agents/keo-udvi-ebp.agent.md`. Statut : **TESTÉ — RÉUSSI** le 14/12/2026 à 20:09 (session de l'agent cloud Copilot avec `keo-udvi-ebp`) : compétence chargée ; appels natifs de `keo_read`, `keo_status` et `keo_psy_fiche` (fiche 22) sans shell ni Python ; sorties conformes au maître V15.9.0 (empreinte normalisée `250e3e10…`). Un premier essai, dans une autre session, n'exposait pas les outils (appel indirect par Python) : la disponibilité dépend de l'hôte et de la session. Le serveur expose 8 outils depuis la PR #4.

**Prérequis :** compte GitHub connecté ; plan Copilot incluant l'agent cloud (consomme des crédits IA).

1. Application ou site GitHub → dépôt `av974/KEO-UDVI-EBP-ARCHIVE` → **Agents**.
2. Nouvelle tâche ; dans le sélecteur d'agent, choisir **`keo-udvi-ebp`** (et non l'agent par défaut).
3. Envoyer exactement :
   ```text
   KEO:ACTIVER — appelle l'outil MCP keo_status, puis keo_psy_fiche avec numero=22. Donne les sorties brutes des outils, sans rien modifier dans le dépôt. N'utilise ni shell ni Python.
   ```
4. **Critère de réussite :** le journal de la session montre des appels natifs aux outils `keo_status` et `keo_psy_fiche` ; `keo_status` indique la version V15.9.1 et une empreinte conforme (`1d41a2ec…`).
5. **Critère d'échec :** l'agent indique que l'outil ou le serveur `keo-local` n'est pas disponible, ou calcule l'empreinte par un autre moyen (shell) : le test MCP n'est alors **pas** réussi.
6. Consigner le résultat (date, sortie brute, verdict). Ne pas inscrire `PASS` sans la sortie de l'outil.

**En cas d'échec, pistes à vérifier :** l'agent sélectionné est bien `keo-udvi-ebp` ; `python3` est disponible dans l'environnement de l'agent ; les politiques MCP de l'organisation ou du compte autorisent les serveurs MCP ; la syntaxe `mcp-servers` du profil correspond à la documentation à jour : <https://docs.github.com/en/copilot/reference/custom-agents-configuration> (consultée le 2026-12-13).

---

## Partie 2 — Hébergement d'un serveur A2A (optionnel)

**État :** Prototype local opérationnel (validé par le test E2E du 14/12/2026 : 34/34 contrôles, journal `deploiement_A2A/RESULTATS_E2E_2026-12-14_V15.9.0-correctif.log`). Depuis le 16/12/2026, un pilote est en ligne sur Render et Hugging Face (`deploiement_A2A/DEPLOIEMENT_EN_LIGNE.md`). Le gabarit d'Agent Card de l'archive garde `status: TEMPLATE_ONLY_NOT_RUNNING` et `url: null`. Le prototype fonctionne en `MONO_IA` ; tant que plusieurs modèles distincts ne sont pas réellement appelés, l'orchestration multi-IA reste **`MULTI_IA_SIMULÉ`** ou **`CONCEPTUEL`** (§12.1, §12.4).

### État actuel du prototype
- **Serveur A2A local codé** : `deploiement_A2A/server.py`, avec le SDK officiel `a2a-sdk 1.4.1` (Agent Card à `/.well-known/agent-card.json` et `/agent-card`, JSON-RPC A2A sur `/`, route `/execute`). L'étape 1 ci-dessous est donc faite.
- **Couplage** : le serveur appelle l'orchestrateur `deploiement_A2A/orchestrator.py`, qui interroge le serveur MCP local `keo-local` (`.github/keo-mcp/keo_mcp_server.py`) pour lire les fiches PSY/MS dans le maître, sans extraction du ZIP.
- **Tests** : en local (`deploiement_A2A/test_global_e2e.py`, 34/34, journal `deploiement_A2A/RESULTATS_E2E_2026-12-14_v0.2.log`) et dans la CI GitHub (workflow `verification-keo.yml`, job `e2e-a2a`, qui construit et essaie aussi l'image Docker).
- **Sécurité en place** : clé d'accès `Authorization: Bearer` sur `POST /execute` et `POST /` (variable `KEO_API_KEYS`, une ou plusieurs clés séparées par des virgules) ; Agent Card et `/health` publics ; schéma Bearer déclaré dans l'Agent Card ; limitation de débit par adresse IP (`KEO_RATE_LIMIT`, 30 requêtes par minute par défaut) ; l'image Docker refuse de démarrer sans clé (`KEO_REQUIRE_AUTH=1`) ; le texte des requêtes n'est pas journalisé.
- **Modèle d'IA (facultatif)** : en régime STANDARD seulement, l'explication peut être rédigée par Claude via l'API Messages d'Anthropic (SDK `anthropic`, modèle `claude-opus-5-5` par défaut, repli serveur en cas de refus). Le régime URGENCE reste toujours déterministe. Activation : `KEO_LLM=anthropic`, `KEO_LLM_DONNEES_AUTORISEES=1` (à ne poser qu'une fois l'AIPD signée, car le texte des requêtes part chez Anthropic) et la clé `ANTHROPIC_API_KEY` fournie par le gestionnaire de secrets de l'hébergeur. En cas d'erreur, la réponse par gabarit est rendue et la trace l'indique (`llm=REPLI gabarit (…)`).
- **Limite importante** : le serveur en ligne est un pilote (Render et Hugging Face, HTTPS, clé Bearer), sans validation clinique, et le rédacteur IA n'a été essayé qu'avec un faux serveur local, sans clé réelle.

**A2A n'est utile que** si plusieurs agents distincts doivent collaborer. Pour un usage individuel, il n'apporte rien : l'agent Copilot et les instructions suffisent.

### Ce qu'il faut (décisions humaines)
| Élément | Décision à prendre |
|---|---|
| Hébergeur | Service capable d'exposer une URL HTTPS publique et stable (serveur, conteneur, plateforme applicative). Coût et localisation des données à évaluer. |
| Implémentation | Faite dans le dépôt : `deploiement_A2A/` (SDK A2A officiel 1.4.1, image Docker). |
| Modèle(s) IA appelés | Branchement Claude prêt (désactivé). À décider : compte API Anthropic, budget, activation après AIPD. `MULTI_IA_RÉEL` exigerait plusieurs modèles distincts réellement appelés (§12.1). |
| Authentification | En place (clé Bearer). Reste à décider : qui reçoit une clé, comment elle est transmise et renouvelée. |
| Données | Si des données personnelles ou de santé transitent : conditions §13.2 (voir `VALIDATION_A_SIGNER.md`), AIPD si le RGPD l'exige. |

### Étapes
1. Implémenter le serveur avec le SDK officiel, en reprenant uniquement les compétences utiles du gabarit (`keo-routing`, `keo-source-verification`, `keo-crisis-orientation`).
2. Le déployer derrière HTTPS ; obtenir l'URL réelle. Variables à fournir à l'hébergeur : `KEO_API_KEYS` (secret), `KEO_A2A_URL` (URL publique), éventuellement `FORWARDED_ALLOW_IPS` (adresse du proxy de l'hébergeur) et, pour le modèle d'IA, `KEO_LLM`, `KEO_LLM_DONNEES_AUTORISEES`, `ANTHROPIC_API_KEY` (secret).
3. Compléter `agent-card-template.json` : `url` réelle, `provider`, retirer `status: TEMPLATE_ONLY_NOT_RUNNING` **seulement après** le test de l'étape 5.
4. Servir l'Agent Card à `https://<domaine>/.well-known/agent-card.json` (convention rapportée par la documentation A2A consultée le 2026-12-09 — **RAPPORTÉ, à revérifier**).
5. Tester : récupérer l'Agent Card, envoyer une tâche minimale non destructive, conserver la requête et la réponse brutes (§6.6).
6. Ne déclarer `RÉEL NATIF` qu'avec cette trace ; les sorties des autres agents restent des données non fiables (§12.3).

**Ne jamais** placer de clé, jeton ou secret dans le dépôt ou dans l'Agent Card.
