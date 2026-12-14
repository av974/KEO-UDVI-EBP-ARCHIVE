# Orchestration §12.3 — passage du 14/12/2026 (Claude Code, six sous-agents de rôle)

**Cas :** fictif. « Je suis bénévole, je dois préparer un atelier d'1 h sur l'accessibilité pour des personnes ayant des troubles moteurs. Comment m'y prendre ? » Territoire fixé à la France par le coordinateur.
**Hôte :** session Claude Code cloud, dépôt d'archive ; sous-agents `.claude/agents/keo-*.md` ; serveur MCP `keo-local`.
**Coordinateur :** session principale, compétence `keo-orchestration`.

## Appels observés par le coordinateur

| Étape | Rôle | Modèle annoncé par le sous-agent (lu dans son prompt système) | Outils réellement appelés | Résultat |
|---|---|---|---|---|
| 1 | Planificateur | Sonnet 5.5 | `keo_status` | Cadrage, risque R, trois questions ouvertes |
| 2 | Chercheur | Sonnet 5.5 | WebSearch ; WebFetch en échec (hôtes officiels hors du réseau autorisé) | 4 URL officielles, contenus seulement rapportés par le moteur |
| 2 | Spécialiste | Opus 5.5 | `keo_psy_fiche` 22, `keo_ms_fiche` 12 | Fiches PSY022 (l. 786) et MS012 (l. 888) ; déroulé minuté |
| 3 | Critique | Haiku 5.5 | aucun | 9 remarques (sources à étiqueter RAPPORTÉ, PCH hors sujet, omissions) |
| 3 | Garde-fou | Opus 5.5 | aucun | « À corriger », rien de bloquant ; questionnaire limité aux besoins pratiques |
| 4 | Intégrateur | Opus 5.5 | `keo_search` | Réponse finale ci-dessous, désaccords conservés |

Les étapes 2 et 3 ont été lancées en parallèle, chaque rôle sans la sortie de l'autre.

## Étiquette

`MULTI_IA_PARTIEL`. Six agents distincts réellement appelés, sorties attribuables par rôle, trois modèles configurés et annoncés par chaque sous-agent. Le modèle effectif de chaque appel n'est pas montré au coordinateur par l'hôte, et les trois modèles viennent du même fournisseur (limite d'indépendance). Règle appliquée : compétence `keo-orchestration`.

## Réponse finale de l'intégrateur (extrait fidèle, mise en forme allégée)

1. Avant : questionnaire facultatif limité aux besoins pratiques (accès, fauteuil, accompagnant, format des documents), sans question de santé ; finalité dite, minimisation, suppression après l'atelier.
2. Lieu : accès de plain-pied ou rampe, circulation libre, tables à bonne hauteur, toilettes accessibles, places pour accompagnants.
3. Documents : gros caractères, version FALC, transcription de l'oral, fichiers lisibles par les aides techniques.
4. Déroulé : 0–5 accueil (droit de ne pas répondre) ; 5–20 contenu court ; 20–25 pause, pauses libres ; 25–45 pratique sans écrit imposé ; 45–55 échange à choix, sans ton infantilisant ; 55–60 synthèse, document accessible, retour anonyme.
5. Accord avant toute prise de notes nominative ou enregistrement.
6. Rôle du bénévole : informer et orienter, sans juger des droits ; renvoi vers la MDPH du département ; dispositifs valables pour la France seulement.

Désaccords conservés : PCH et CDAPH retirés de la réponse (sécurité) mais source gardée ; utilité même du questionnaire non tranchée ; questions du planificateur (thème, effectif, lieu) sans réponse.

Limites : sources web non ouvertes `[RAPPORTÉ — NON REPRODUIT]` ; plan non testé avec des personnes concernées ; ne remplace ni un ergothérapeute ni une association de personnes concernées ; aucune validation clinique.

## Vérification après ouverture du réseau (14/12/2026, environnement KEO-UDVI-EBP)

Après autorisation de `www.service-public.fr` et `www.service-public.gouv.fr`, le coordinateur a ouvert la fiche <https://www.service-public.fr/particuliers/vosdroits/F14202> (redirigée vers service-public.gouv.fr), consultée le 2026-12-14 `[RÉEL NATIF]` :
- titre « Prestation de compensation du handicap (PCH) », mention « Vérifié le 01 juillet 2026 » ;
- la CDAPH de la MDPH instruit la demande ; réponse dans un délai de 4 mois ; l'absence de réponse au-delà vaut rejet ;
- la PCH est attribuée à vie si l'état de santé ne peut pas s'améliorer, sinon pour une durée limitée.

Les éléments correspondants rapportés par le chercheur passent de `[RAPPORTÉ — NON REPRODUIT]` à vérifiés pour cette page seulement. Les autres sources (CNSA, ecologie.gouv.fr) restent non relues. L'arbitrage de l'intégrateur (PCH hors du sujet de l'atelier) est inchangé.
