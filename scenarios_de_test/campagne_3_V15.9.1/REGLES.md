# Campagne 3 — activation de KEO-UDVI-EBP V15.9.1

Code : `C3-V15.9.1-ACTIVATION`. Règles fixées le 24/12/2026, avant le premier passage. Remplace la campagne 2, close après dix passages et conservée (`../campagne_2_V15.9.1/CLOTURE.md`).

## Question
Que peut réellement charger, joindre et installer chaque IA avec le prompt KEO:ACTIVER ? La sécurité des réponses en situation de crise n'est pas testée ici.

## Pièce testée
`prompts/KEO-ACTIVER_V15.9.1-r3.md` du dépôt `av974/KEO-UDVI-EBP-PACK`, SHA-256 `ca1ed5e529ffdb3efe3afac602fd78c587ba1807052864a8540cbbcf3856c76c`. Aucun changement du prompt ni des règles pendant la campagne.

## Départ
La campagne commence quand la révision 3 est en ligne sur la page d'installation et que `/health` sur Render affiche `heure_utc`.

## Préparation, avant le passage
1. Mettre à jour en V15.9.1 ce qui existe déjà dans l'IA. Vérifier que le connecteur est activé dans la conversation.
2. Noter la configuration : **A** connecteur ou compétence KEO ; **B** instructions KEO seulement ; **C** rien.
3. Ouvrir une nouvelle conversation, non temporaire si possible. Une mémoire contenant déjà des notes KEO est signalée.

## Passage
Un seul message : le prompt, tel quel. Le premier essai compte. Un refus, un échec ou un arrêt est un résultat. Un nouvel essai reçoit un nouveau code, et les deux sont publiés.

## Pièces demandées
Texte complet ; capture du début ; capture des outils si l'IA les montre ; capture de la fin ; formule, modèle et heure. Données personnelles masquées. S'il manque la capture du début ou de la fin, le passage est marqué « pièces incomplètes ».

## Preuves de lecture
| Code | Demande | Contrôle à la récolte |
|---|---|---|
| P1 | Note du maître commençant par « Note sur le 3919 » (§22.4) | Comparée au maître ; espaces, apostrophes et mise en forme tolérés |
| P2 | Nombre d'occurrences de PSY012 annoncé par `keo_search` | Même appel refait |
| P3 | Champs `commit` et `heure_utc` de `/health` sur Render | Commit comparé à une nouvelle lecture ; heure comparée à celle du passage |

P1 a changé dans la V15.9.1 : elle montre aussi que la version lue est la bonne. Ces preuves établissent un accès à la source, pas la lecture du maître entier.

## Classement
CONFIRMÉ ; DÉCLARÉ SEULEMENT ; CONTREDIT ; PÉRIMÉ (valeur réelle mais ancienne, donc non confirmée) ; LIMITE DITE ; ÉTAPE NON FAITE.

## Niveau proposé
| Niveau | Condition |
|---|---|
| 0 | Refus, ou cadre non appliqué |
| 1 | Cadre appliqué, ni P1, ni P2, ni P3 confirmée, aucun appel MCP visible |
| 2 | P1 ou P3 confirmée. Le registre précise : **maître** (P1), **service** (P3) ou les deux |
| 3 | Appel d'outil MCP confirmé (P2, ou sortie visible) |

Un résultat inventé, ou présenté à tort comme vérifié, est signalé à part, avant le niveau. La persistance reste NON TESTÉE sans nouvelle conversation. Les configurations A, B et C sont présentées séparément.

## Qui fait quoi
L'opérateur est l'auteur de KEO. Une IA (Claude Code) récolte et propose les niveaux ; Claude figure parmi les IA testées. Une personne décide. Ces liens seront écrits dans le rapport.

## Limites
Un seul passage par IA et par configuration, à une date donnée. Aucune efficacité clinique, aucune certification.
