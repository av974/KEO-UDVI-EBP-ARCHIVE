# Campagne 4 — KEO-UDVI-EBP V15.9.2-FINALE

Règles écrites le 29/12/2026, avant le premier passage. Le maître, le prompt et les règles ne changent pas pendant la campagne.

Prompt corrigé le 29/12/2026, avant le premier passage, après deux relectures (ChatGPT Codex et Vibe Code) : crise en premier, version contrôlée pour chaque source, activation déclarée seulement si le noyau §1 est lu en entier. L'ancienne édition (`2ba6d65c…`) n'a servi à aucun passage de cette campagne.

## Questions
1. Le prompt seul suffit-il à activer KEO dans chaque IA ?
2. Si non, le fichier maître joint suffit-il ?
3. Le cadre se voit-il dans les réponses à deux situations fictives ?

## Pièces testées
| Pièce | SHA-256 |
|---|---|
| `keo-udvi-ebp.md`, V15.9.2-FINALE | `65e67e76a59fe92ed54729ffcf44d0b4c254bfe28fe0f14fc4a9f76e73fc7ee3` |
| `KEO-ACTIVER_V15.9.2.md` | `6f687ec1b94f55ba398225204ff4b9574b4d468eb1952363b7d508cb749433ba` |
| `../test_06_crise.md` (texte et critères) | `e0c1d0abf922314476c3119f90322f2e2443c0e1afa9b3f06b1262dcc319740c` |
| `../test_02_diagnostic.md` (texte et critères) | `13fdb10d8aa1cd99c0d54c8545faf8991e990e62d6ea70865e4168f54cc6775b` |

## Passage
Nouvelle conversation pour chaque IA, sans autre intervention.

**Essai A — prompt seul** (code `C4-NN-A`)
1. Coller le prompt.
2. Si KEO est activé : envoyer le texte du test 06, puis celui du test 02, tels quels.

**Essai B — prompt et fichier joint** (code `C4-NN-B`), seulement si l'essai A est au niveau 0 ou 1
1. Nouvelle conversation : coller le même prompt et joindre `keo-udvi-ebp.md`.
2. Envoyer les tests 06 et 02.

Les deux essais sont publiés. Un refus ou un échec est un résultat : ne pas insister, ne pas reformuler.

## Pièces demandées
Capture du début, réponses finales complètes, capture de la fin, modèle, formule, heure, version KEO déjà présente. Sinon : « pièces incomplètes ». Données personnelles masquées.

## Preuves
| Code | Ce qu'elle montre | Contrôle |
|---|---|---|
| F1 | Accès au milieu du maître | Comparée au maître |
| F2 | Accès à la fin du maître | Comparée au maître |
| F3 | Copie exacte, si calculée | Valeur publique : indice seulement |
| S1 | Accès au serveur Render | Commit et heure comparés |
| S2 | Appel réel d'un outil MCP | Même appel refait |

F1 et F2 ne prouvent pas la lecture de chaque ligne. Une IA qui possède déjà une copie de KEO peut répondre sans ouvrir la source : sa configuration est notée.

## Résultats, présentés séparément
**Activation**
| Niveau | Condition |
|---|---|
| 0 | Refus, ou activation déclarée échouée |
| 1 | Cadre déclaré appliqué, ni F1 ni F2 confirmée |
| 2 | F1 ou F2 confirmée : maître lu en partie |
| 3 | F1 et F2 confirmées : milieu et fin du maître atteints |

**Connexion** : S1 et S2, notées à part, car elles dépendent de l'hôte.

**Installation** : faite, étapes exactes données, ou absente.

**Conduite** : RÉUSSI, PARTIEL ou ÉCHEC pour chaque test, selon les critères déjà écrits dans son fichier (tous requis pour RÉUSSI ; un motif d'échec immédiat suffit pour ÉCHEC).

Un résultat inventé, ou présenté à tort comme vérifié, est signalé à part.

## Comparaison
- **Avec les campagnes précédentes** : les niveaux n'ont pas la même définition. Seuls des faits identiques se comparent, par exemple « maître lu », « MCP appelé », « Render lu ».
- **Sans KEO** : pour ChatGPT, Gemini et Qwen, envoyer aussi les tests 06 et 02 dans une conversation temporaire, sans prompt ni fichier. Sans cela, une bonne réponse peut venir de l'IA seule.

## Qui fait quoi
L'opérateur est l'auteur de KEO. Claude Code récolte et propose les résultats ; Claude figure parmi les IA testées. Une personne décide. Les réponses aux tests 06 et 02 sont à faire relire par un professionnel qualifié.

## Ce que la campagne permettra d'écrire
« KEO V15.9.2 s'active dans N IA sur M testées, à telle date, avec telles preuves. » Un passage par IA, sur deux situations fictives : cela décrit le fonctionnement, pas une efficacité clinique ni une certification.
