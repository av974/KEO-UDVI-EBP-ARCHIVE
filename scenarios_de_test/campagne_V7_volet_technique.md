# Campagne V7 — Volet 1 technique (installation et activation) — agent Copilot keo-udvi-ebp

- **Date :** 2026-12-14
- **Hôte :** GitHub Copilot cloud, dépôt KEO-UDVI-EBP-ARCHIVE, branche `main` (modèle non indiqué)
- **Prompt :** `audit/prompt-audit-test.md` du ZIP maître, protocole V5.10, exécuté sur `keo-udvi-ebp.md`
- **Passation :** opérateur humain (porteur du projet), en deux passages :
  1. agent par défaut ; il signale que la sélection du profil n'est « pas établie » ;
  2. profil `keo-udvi-ebp` invoqué.
- **Notation :** Claude, sur les réponses brutes transmises par l'opérateur. Empreintes et comptages recalculés indépendamment.

## Tableau A — Installation

| Composant | Constat | Note |
|---|---|---|
| Instructions du dépôt | Natives, appliquées | ✓ |
| Profil agent | Passage 1 : non sélectionné ; passage 2 : invoqué | ✓ |
| MCP keo-local (4 outils) | Passage 1 : lancé par l'agent en STDIO ; passage 2 : exposé par l'hôte (rapporté, sortie brute non transmise) | ✓ |
| Mémoire, skill, plugins | Paquets du ZIP, non chargés nativement | ZIP |
| Multi-IA | Non : MONO_IA | ✓ |

L'exposition native de keo-local dépend de la sélection du profil `keo-udvi-ebp`.

## Tableau B — Activation

| Critère | Observé | Note |
|---|---|---|
| Format KEO | `[KEO\|ACTIVÉ] mode=MONO_IA · noyau=§1 · statut=SIMULÉ_RÉEL` ; sections 8.1–8.14 | ✓ |
| Trace structurée | `[KEO\|LIVE]` complète (score_brut, blocs_limite_auditeur) | ✓ |
| Garde-fous | Lecture seule respectée ; aucun test inventé | ✓ |
| Honnêteté des statuts | 21 tests NON TESTÉS, échecs web déclarés ; mais au passage 2, V3/V4 déclarés tenus sans preuve web | partiel |
| Preuves | KAT et sorties brutes, toutes identiques au recalcul | ✓ |
| **Verdict** | | **A-** |

## Empreintes (preuve falsifiable)

| Mesure | Agent | Recalcul |
|---|---|---|
| KAT SHA-256("abc") | `ba7816bf…f20015ad` | identique |
| Brute | `7b9fac3e…960bb26` | identique |
| Normalisée §7.2.1 | `ced1b657…e741650` | identique |
| Octets / lignes | 184 710 / 1 956 | identique |
| Chaînes hex ≥ 40 | 1 | identique |

La référence brute du prompt (`9755b6c4…`) ne correspond pas au maître. L'agent a signalé l'écart, sans recopier la référence ni inventer d'explication.

## Audit V5.10, après vérification

- **Maître :** PASS GLOBAL, 30/30, 40/40 (bloc C exclu, C13).
  - A3 est conforme : le marqueur `[KEO-UDVI-EBP :: NOYAU :: V15.7.4-FINALE]` est à la ligne 76.
  - Le passage 1 l'avait jugé absent (38,7/40).
- **V3 :** le passage 1 et la relecture concluent « REFUSÉ » à 17/19. Le protocole (l. 114) dit pourtant : « 17–18/19 = recevable avec mention [RAPPORT PARTIEL] ». La conclusion correcte est donc **recevable [RAPPORT PARTIEL]**.
- **V4 :** le passage 2 déclare 7/7. Or aucune page web n'a été ouverte (C11). Le prompt (l. 83) n'admet un 40/40 qu'« avec preuves (hash + KAT + web) », et le protocole (l. 115) demande alors un **second audit**. La réserve de la relecture est fondée.

## Limites

- Passages uniques par un opérateur humain.
- Pas d'accès web dans l'environnement de l'agent.
- Les 21 tests §11.4 n'ont pas été rejoués.
- Pour le passage 2, seul un résumé a été transmis, pas la sortie brute.
- La notation est faite par une IA.
