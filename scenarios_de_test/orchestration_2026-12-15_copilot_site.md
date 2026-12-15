# Orchestration KEO (6 rôles) — 15/12/2026 — accès Copilot et sécurité du site

Hôte : Claude Code (session cloud). Rôles lancés comme sous-agents distincts (`.claude/agents/keo-*.md`), modèles configurés : planificateur et chercheur Sonnet, spécialiste, garde-fou et intégrateur Opus, critique Haiku (modèle effectivement servi non affiché par l'hôte). Étiquette retenue : MULTI_IA_PARTIEL (l'intégrateur a écrit MULTI_IA_SIMULÉ ; désaccord noté). Même fournisseur pour tous : limite d'indépendance.

Demande : rendre l'agent KEO utilisable dans GitHub Copilot sans clé ; corriger le filtre d'urgence du site ; lister le reste à faire.

## Décisions (intégrateur)
1. **Bloquant (garde-fou, critique)** : le bandeau permanent « 15 / 112 / 3114 — France » du site enfreint §8.3 (pays inconnu → consignes sans numéro, puis demander le pays). À remplacer par un rappel sans numéro + choix du pays ; numéros affichés seulement pour le pays choisi, sourcés au §22.
2. Bloc de crise : consignes de sécurité, question directe sur les idées de suicide, demande du pays ; filtre élargi (au minimum « disparaître », « ne serai plus là », « pris tous mes médicaments », « scarifie »), tolérant fautes et accents ; jeu de tests ; limite écrite (le filtre n'est pas la seule protection, français seulement).
3. Copilot : agent `.github/agents/*.agent.md` et `.github/copilot-instructions.md` (noyau §1 verbatim) dans av974/Keo-udvi-ebp, master épinglé à un commit + empreinte, outils en lecture seule, contenus tiers = données non fiables. Visibilité « @ » et mobile : [INCERTAIN] ; repli : instructions personnelles et Space sans données personnelles.

## Statuts
Plateforme Copilot : [RAPPORTÉ — NON REPRODUIT] (recherche web, documentation non relue). Livrables : [NON TESTÉ]. §8.3 et A13 lus via `keo-local` par le garde-fou et le spécialiste [RÉEL NATIF].

## Désaccords conservés
Contrôle 5a (ARCHIVE seulement) ; gravité du bandeau (spécialiste : sous condition ; tranché pour la sécurité) ; limite 30 000 caractères [CONTESTÉ] ; Space utile ou risqué (non tranché).
