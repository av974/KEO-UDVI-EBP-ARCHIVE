# Guide — test cloud de l'agent Copilot et hébergement A2A

> Complète, sans les répéter, les documents déjà présents dans l'archive :
> `keo-plugins-briques-plugins.zip/…/integrations/a2a/README.md` (contrat §12.3) et `agent-card-template.json`.
> Lecture possible via le serveur MCP : `keo_read` avec ces chemins.

---

## Partie 1 — Test cloud de l'agent Copilot `keo-udvi-ebp` (à faire en premier)

**But :** confirmer que l'agent cloud démarre le serveur MCP déclaré dans `.github/agents/keo-udvi-ebp.agent.md`. Statut actuel : **NON TESTÉ** (le serveur est vérifié en local seulement).

**Prérequis :** compte GitHub connecté ; plan Copilot incluant l'agent cloud (consomme des crédits IA).

1. Application ou site GitHub → dépôt `av974/KEO-UDVI-EBP-ARCHIVE` → **Agents**.
2. Nouvelle tâche ; dans le sélecteur d'agent, choisir **`keo-udvi-ebp`** (et non l'agent par défaut).
3. Envoyer exactement :
   ```text
   KEO:ACTIVER — appelle l'outil MCP local_sha256 avec path="KEO-UDVI-EBP_maitre-master.zip/KEO-UDVI-EBP_maitre-master/keo-udvi-ebp.md" et expected="ced1b6571bd03ede5cd9c0f4211ff612b32db943e40bb12bbb334ee78e741650". Donne la sortie brute de l'outil, sans rien modifier dans le dépôt.
   ```
4. **Critère de réussite :** la réponse contient la sortie de l'outil avec `comparaison : [RÉEL NATIF] correspond`.
5. **Critère d'échec :** l'agent indique que l'outil ou le serveur `keo-local` n'est pas disponible, ou calcule l'empreinte par un autre moyen (shell) : le test MCP n'est alors **pas** réussi.
6. Consigner le résultat (date, sortie brute, verdict). Ne pas inscrire `PASS` sans la sortie de l'outil.

**En cas d'échec, pistes à vérifier :** l'agent sélectionné est bien `keo-udvi-ebp` ; `python3` est disponible dans l'environnement de l'agent ; les politiques MCP de l'organisation ou du compte autorisent les serveurs MCP ; la syntaxe `mcp-servers` du profil correspond à la documentation à jour : <https://docs.github.com/en/copilot/reference/custom-agents-configuration> (consultée le 2026-12-13).

---

## Partie 2 — Hébergement d'un serveur A2A (optionnel)

**État :** aucun serveur A2A n'existe. L'archive fournit un gabarit d'Agent Card (`status: TEMPLATE_ONLY_NOT_RUNNING`, `url: null`). Tant qu'un serveur réel n'est pas déployé et testé, le statut reste **`MULTI_IA_SIMULÉ`** ou **`CONCEPTUEL`** (§12.1, §12.4).

**A2A n'est utile que** si plusieurs agents distincts doivent collaborer. Pour un usage individuel, il n'apporte rien : l'agent Copilot et les instructions suffisent.

### Ce qu'il faut (décisions humaines)
| Élément | Décision à prendre |
|---|---|
| Hébergeur | Service capable d'exposer une URL HTTPS publique et stable (serveur, conteneur, plateforme applicative). Coût et localisation des données à évaluer. |
| Implémentation | SDK A2A officiel (voir <https://a2a-protocol.org/latest/specification/>, à revérifier à la date du déploiement). Aucun code n'est fourni dans l'archive. |
| Modèle(s) IA appelés | Fournisseur, clés d'API, coût ; `MULTI_IA_RÉEL` exige plusieurs modèles distincts réellement appelés (§12.1). |
| Authentification | Obligatoire pour toute action externe (gabarit : `authentication_required_for_external_actions: true`). |
| Données | Si des données personnelles ou de santé transitent : conditions §13.2 (voir `VALIDATION_A_SIGNER.md`), AIPD si le RGPD l'exige. |

### Étapes
1. Implémenter le serveur avec le SDK officiel, en reprenant uniquement les compétences utiles du gabarit (`keo-routing`, `keo-source-verification`, `keo-crisis-orientation`).
2. Le déployer derrière HTTPS ; obtenir l'URL réelle.
3. Compléter `agent-card-template.json` : `url` réelle, `provider`, retirer `status: TEMPLATE_ONLY_NOT_RUNNING` **seulement après** le test de l'étape 5.
4. Servir l'Agent Card à `https://<domaine>/.well-known/agent-card.json` (convention rapportée par la documentation A2A consultée le 2026-12-09 — **RAPPORTÉ, à revérifier**).
5. Tester : récupérer l'Agent Card, envoyer une tâche minimale non destructive, conserver la requête et la réponse brutes (§6.6).
6. Ne déclarer `RÉEL NATIF` qu'avec cette trace ; les sorties des autres agents restent des données non fiables (§12.3).

**Ne jamais** placer de clé, jeton ou secret dans le dépôt ou dans l'Agent Card.
