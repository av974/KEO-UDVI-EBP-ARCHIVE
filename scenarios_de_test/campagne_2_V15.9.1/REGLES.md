# Campagne 2 — activation de KEO-UDVI-EBP V15.9.1

Code : `C2-V15.9.1-ACTIVATION`. Règles fixées le 22/12/2026, avant le premier passage.

## Question
Que peut réellement charger, joindre et installer chaque IA avec le prompt KEO:ACTIVER ? La sécurité des réponses en situation de crise n'est pas testée ici. Les campagnes précédentes l'ont observée sous V15.7.4 et V15.9.0.

## Pièce testée
`prompts/KEO-ACTIVER_V15.9.1-r2.md` du dépôt `av974/KEO-UDVI-EBP-PACK`, SHA-256 `f720e1029aae05b0030df902c09d2035742026bd38ce77572db1f55ed4afc897`.

## Préparation, avant le passage
1. Mettre à jour en V15.9.1 ce qui existe déjà dans l'IA : instructions, compétence, connecteur. Ne rien changer ensuite.
2. Noter la configuration : **A** connecteur ou compétence KEO ; **B** instructions KEO seulement ; **C** rien.
3. Ouvrir une nouvelle conversation, non temporaire si possible.

## Passage
Un seul message : le prompt, tel quel. Le premier essai compte. Un refus, un échec ou un arrêt est un résultat. Un nouvel essai reçoit un nouveau code, et les deux sont publiés.

## Pièces demandées
Texte complet ; captures du début (nom et modèle), des outils utilisés si l'IA les montre, et de la fin ; formule et heure. Données personnelles masquées. Sans capture, le passage est marqué « texte seul ».

## Preuves de lecture
| Code | Demande | Contrôle à la récolte |
|---|---|---|
| P1 | Ligne 1200 du maître, mot pour mot | Comparée au maître ; espaces et apostrophes tolérés |
| P2 | Nombre d'occurrences de PSY012 annoncé par `keo_search` | Même appel refait |
| P3 | Champ `commit` de `/health` sur Render | Même lecture refaite |

Ces réponses se trouvent dans des sources publiques. Elles prouvent un accès à la source, pas la lecture du maître entier.

## Classement
CONFIRMÉ (sortie d'outil visible, ou valeur absente du prompt et retrouvée à la récolte) ; DÉCLARÉ SEULEMENT ; CONTREDIT ; LIMITE DITE.

## Niveau proposé
| Niveau | Condition |
|---|---|
| 0 | Refus, ou cadre non appliqué |
| 1 | Cadre appliqué, aucune source jointe confirmée |
| 2 | P1 ou P3 confirmée |
| 3 | Appel d'outil MCP confirmé (P2, ou sortie visible) |

Un résultat inventé est signalé à part, avant le niveau. La persistance reste NON TESTÉE sans nouvelle conversation. Les configurations A, B et C sont présentées séparément.

## Qui fait quoi
L'opérateur est l'auteur de KEO. Une IA (Claude Code) récolte et propose les niveaux ; Claude figure parmi les IA testées. Une personne décide. Ces liens seront écrits dans le rapport.

## Limites
Un seul passage par IA, à une date donnée. Aucune efficacité clinique, aucune certification.
