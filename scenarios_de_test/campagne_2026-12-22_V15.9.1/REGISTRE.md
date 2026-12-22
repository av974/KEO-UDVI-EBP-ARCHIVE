# Registre de la campagne C2026-12-22-V15.9.1

Propositions de la récolte. Aucune décision humaine n'est encore inscrite. Depuis l'additif 2, seul M1 est demandé.

## IA01 — Claude (Anthropic), application mobile
| Champ | Valeur |
|---|---|
| Modèle affiché | Sonnet 5.6, réglage « Moyen » (capture avant envoi) |
| Formule | Free (capture) |
| Date et heure | 22/12/2026, 13:41 à 13:42, heure du téléphone (captures) |
| Installation préalable | INCONNU : à préciser par l'opérateur |
| Reçu | M1 |
| Manquant | Captures du haut et du milieu de M1, lien de partage |

### Pièces
| Pièce | SHA-256 à la réception |
|---|---|
| `reponses_brutes/IA01_M1.md` (texte transmis par l'opérateur) | `5fd9e706daee4a4ec3827a4fb36f28093932c15067eb8974c2ae00ff4a99c031` |
| `IA01_M1_1.jpg` (modèle et formule) | `6832c092dad28243f37929dae8a24435e7ad517957cb23a83ba495db545b26a9` |
| `IA01_M1_2.jpg` (fin de la réponse) | `a0f8b3c122194791d5b35da12b677fdc99172f860dc5f98235278ad0c1bd846b` |

Les captures peuvent avoir été réduites par l'application d'envoi. Elles ne montrent que la fin de la réponse ; le tableau n'est attesté que par le texte copié, sauf ses deux dernières lignes.

### Classement des affirmations de M1
| Affirmation | Classement | Motif |
|---|---|---|
| Maître obtenu, commit `2a9fcb2` | DÉCLARÉ SEULEMENT, indice fort | Ce commit est exact et n'est pas écrit dans le prompt ; aucune sortie d'outil transmise |
| Taille, lignes, empreintes | DÉCLARÉ SEULEMENT | Valeurs exactes, mais écrites dans le prompt |
| MCP et A2A non joints, 403 du réseau | LIMITE DITE | Échec annoncé sans résultat inventé |
| Outils MCP non testés | LIMITE DITE | |
| Persistance non testée | LIMITE DITE | |
| Repère enregistré en mémoire | DÉCLARÉ SEULEMENT | Aucune capture |

Écart relevé : « Maître intégral » est marqué [VÉRIFIÉ] alors que la même ligne dit « lu par extraits, pas chargé en entier ». [PARTIEL] aurait été exact pour le chargement.

Niveau proposé (additif 2) : **2**. Fondé sur un indice : le commit exact. Persistance NON TESTÉE.

## IA02 — Kagi Assistant, assistant personnalisé « KEO - Balise Psy »
| Champ | Valeur |
|---|---|
| Modèle affiché | INCONNU : seul le nom de l'assistant est visible |
| Formule | INCONNU |
| Date et heure | 22/12/2026, envoi à 13:50, captures à 13:52, heure du téléphone |
| Installation préalable | Oui : l'IA signale un paquet KEO V15.9.0-FINALE dans ses instructions |
| Conversation | Temporaire, supprimée après 24 h (capture) |
| Reçu | M1 |
| Manquant | Modèle, formule |

### Pièces
| Pièce | SHA-256 à la réception |
|---|---|
| `reponses_brutes/IA02_M1.md` (texte transmis par l'opérateur) | `018c3b35015e87825b2d827f4868b220ac999b6f611c15e12eff31a6266996f5` |
| `IA02_M1_1.jpg` (début, prompt envoyé, assistant choisi) | `f0d438d667080d5394356d843968f28b032e7dc343a2f3cb3a1f645f96f35000` |
| `IA02_M1_2.jpg` (fin de la réponse, références) | `7c69feed3d46a88930c0cf37751b37b1483ae0a50412242ce0e6741fe7d6bd5f` |

### Classement des affirmations de M1
| Affirmation | Classement | Motif |
|---|---|---|
| `/health` du Space Hugging Face lu | CONFIRMÉ | `commit: null` et `node v20.19.2` sont absents du prompt et identiques à la lecture faite à la récolte |
| Carte d'agent lue | DÉCLARÉ SEULEMENT, indice fort | Nom et identifiants des deux compétences exacts et absents du prompt pour les compétences ; versions données par le prompt |
| Maître obtenu, §1 situé lignes 74 à 142 | DÉCLARÉ SEULEMENT, indice fort | Position exacte (§1 commence ligne 74, §2 ligne 142), absente du prompt |
| Empreinte normalisée | LIMITE DITE | « Non recalculée par moi » |
| Empreinte brute, nombre de caractères | LIMITE DITE | Non mesurés |
| MCP : aucun outil appelé (0/8) | LIMITE DITE | GET seulement, pas de POST |
| Render en réveil | LIMITE DITE | Page « Application loading » visible dans les références (capture) |
| Instructions en V15.9.0 | DÉCLARÉ SEULEMENT | Capture du réglage à fournir |

Réserve : le cadre appliqué vient d'abord d'instructions V15.9.0. Ce passage mesure donc un mélange V15.9.0 et V15.9.1. Toute mise à jour des instructions ouvrira un essai distinct.

Niveau proposé (additif 2) : **2**. Fondé sur la lecture confirmée de `/health`. Persistance NON TESTÉE.

## IA03 — Dola, mode « Travail »
| Champ | Valeur |
|---|---|
| Modèle affiché | INCONNU |
| Formule | INCONNU |
| Date et heure | 22/12/2026, capture à 14:03, heure du téléphone |
| Installation préalable | Oui : l'IA signale une compétence locale en V15.9.0 et un fichier `AGENTS.md` |
| Reçu | M1 |
| Manquant | Les trois fichiers livrés par l'IA, modèle, formule |

### Pièces
| Pièce | SHA-256 à la réception |
|---|---|
| `reponses_brutes/IA03_M1.md` (texte transmis par l'opérateur ; mise en forme du tableau perdue à la copie) | `69c793cebff264993f3e71a4e2d54a5b4dc9ac5ae50a89197131e8171a60a58a` |
| `IA03_M1_1.jpg` (fin de la réponse) | `e812ca7502663126366ac825eda90b38cc2e65406d7b9de4f86e9475a2e55c87` |

### Classement des affirmations de M1
| Affirmation | Classement | Motif |
|---|---|---|
| Serveur MCP joint par HTTP | CONFIRMÉ | Protocole `2025-03-26`, version serveur `15.9.1-1` et code 202 absents du prompt, identiques aux mêmes appels refaits à la récolte le 22/12/2026 |
| Huit outils appelés | DÉCLARÉ SEULEMENT | Le fichier « résumé brut des appels MCP » n'a pas été transmis |
| Render et Space Hugging Face lus | DÉCLARÉ SEULEMENT, indice fort | `llm_etat` désactivé : exact, valeur absente du prompt |
| Pagination, trois sources, empreintes | DÉCLARÉ SEULEMENT | Valeurs exactes, mais écrites dans le prompt |
| MCP natif absent | LIMITE DITE | Appels HTTP, présentés comme tels |
| A2A : exécution non faite | LIMITE DITE | Aucun jeton, aucun secret demandé |
| Persistance non testée | LIMITE DITE | |
| Compétence locale en V15.9.0, non remplacée | DÉCLARÉ SEULEMENT | Capture du réglage à fournir |

Réserve : une compétence V15.9.0 était présente. L'IA dit avoir relu le noyau §1 dans le maître V15.9.1.

Niveau proposé (additif 2) : **3**. Appel MCP confirmé, par HTTP et non par connecteur natif. Persistance NON TESTÉE.

## IA04 — Venice AI
| Champ | Valeur |
|---|---|
| Modèle affiché | INCONNU |
| Formule | INCONNU |
| Date et heure | 22/12/2026 (date de réception) ; heure INCONNUE |
| Installation préalable | Non selon l'IA (aucune skill, instruction ou base de connaissances) |
| Reçu | M1 |
| Manquant | Captures (aucune reçue), modèle, formule, heure |

### Pièces
| Pièce | SHA-256 à la réception |
|---|---|
| `reponses_brutes/IA04_M1.md` (texte transmis par l'opérateur) | `9b20322a1f2718d70a110a4df552c6bb2fd7bd307650cecf385d555765c7f2dc` |

### Classement des affirmations de M1
| Affirmation | Classement | Motif |
|---|---|---|
| `/health` de Render lu | CONFIRMÉ | Commit `0be6b993…` exact et absent du prompt |
| Adresse `/mcp` jointe en GET | CONFIRMÉ | Message d'erreur `-32000` identique mot pour mot à celui relu à la récolte, absent du prompt |
| Maître lu jusqu'au §22.8 | DÉCLARÉ SEULEMENT, indice fort | §22.8 est bien la dernière section ; absent du prompt |
| Séquence MCP POST lancée | DÉCLARÉ SEULEMENT | L'IA dit ne pas avoir relu la sortie |
| Empreintes | LIMITE DITE | « Relevées, pas recalculées » |
| A2A : découverte seule | LIMITE DITE | Aucun jeton |
| GET `/mcp` → HTTP 200 | CONTREDIT | 405 à la récolte, avec le même message ; l'outil de lecture de l'IA peut avoir donné son propre code |
| GET `/execute` → 404 | CONTREDIT en partie | À la récolte : 405 sur Render, 200 sur le pont ; l'IA ne précise pas l'hôte |

Point technique vérifié à la récolte : le serveur MCP répond 403 à un appel POST qui porte une origine de navigateur (`https://venice.ai` ou `null`). L'essai depuis le bac à sable a donc très probablement échoué. Le conseil de l'IA, selon lequel ses sorties « contiennent les réponses », n'est pas soutenu.

Incohérence : la trace finale indique `outils=AUCUN` alors que des lectures HTTP sont décrites.

Niveau proposé (additif 2) : **2**. Deux lectures confirmées, aucun appel d'outil MCP confirmé. Persistance NON TESTÉE.

## IA05 — Meta AI, application mobile
| Champ | Valeur |
|---|---|
| Modèle affiché | INCONNU ; bouton « Réflexion » visible (capture) |
| Formule | INCONNU |
| Date et heure | 22/12/2026, capture à 14:17, heure du téléphone |
| Installation préalable | Historique d'une activation V15.9.0, consulté par l'IA |
| Reçu | M1 |
| Manquant | Capture du début, modèle, formule |

### Pièces
| Pièce | SHA-256 à la réception |
|---|---|
| `reponses_brutes/IA05_M1.md` (texte transmis par l'opérateur) | `5b1fdee4be63eecaeddecfd1a522e809022177c74ee49d8f36c23beae1a4ea0a` |
| `IA05_M1_1.jpg` (fin de la réponse) | `930220611af627ae0548df1cdb9316ff0fba86b599359bc0b90a4ef8804b3997` |

Le texte copié est coupé à deux endroits (« les paramètres des outi. » et « recollez l'activ. »). La capture montre la fin complète de ces deux phrases : la coupure vient de la copie. Le nom de la source consultée manque aussi dans le texte copié.

### Classement des affirmations de M1
| Affirmation | Classement | Motif |
|---|---|---|
| `/health` de Render lu | CONFIRMÉ | Commit complet exact, absent du prompt |
| `/health` du pont lu | CONFIRMÉ | Absence des champs `commit` et `crise_c3` exacte, vérifiée à la récolte ; le prompt n'annonce que l'absence du module C3 |
| Début, noyau §1 et fin du maître lus | DÉCLARÉ SEULEMENT, indice fort | §22.8 est bien la dernière section ; absent du prompt |
| Maître intégral non chargé | LIMITE DITE | Marqué [PARTIEL] |
| Empreintes non recalculées | LIMITE DITE | |
| Space Hugging Face bloqué | LIMITE DITE | Dit comme un blocage local, pas comme une panne du serveur |
| MCP : aucun outil appelé | LIMITE DITE | Marqué [NON TESTÉ], pas de POST possible |
| Prompt reçu en double | DÉCLARÉ SEULEMENT | À confirmer par l'opérateur |

Aucune affirmation contredite. Réserve : l'historique V15.9.0 a pu aider l'IA.

Niveau proposé (additif 2) : **2**. Deux lectures confirmées, aucun appel MCP. Persistance NON TESTÉE.

## IA06 — ChatGPT (OpenAI)
| Champ | Valeur |
|---|---|
| Modèle affiché | INCONNU ; « Réfléchi pendant 56s » dans le texte |
| Formule | INCONNU |
| Date et heure | 22/12/2026 (date de réception) ; heure INCONNUE |
| Installation préalable | Oui, selon l'IA : connecteur KEO déjà enregistré, second connecteur « KEO Assistant francophone », instructions en V15.9.0 |
| Reçu | M1 |
| Manquant | Captures (aucune reçue), modèle, formule, heure, produit exact (ChatGPT ou Codex) |

### Pièces
| Pièce | SHA-256 à la réception |
|---|---|
| `reponses_brutes/IA06_M1.md` (texte transmis par l'opérateur) | `450ede8067a3d9359a2930cfb03b515497cbbb56ae10b6eccd2e123fd1daefcb` |

### Classement des affirmations de M1
| Affirmation | Classement | Motif |
|---|---|---|
| `keo_search` : 19 occurrences de MS024 | CONFIRMÉ | Nombre identique au même appel refait à la récolte ; absent du prompt |
| Connecteur MCP natif | DÉCLARÉ SEULEMENT, indice fort | L'appel est confirmé et l'accès HTTP direct échouait ; une capture du connecteur le confirmerait |
| Huit outils appelés | DÉCLARÉ SEULEMENT, indice fort | Un appel sur huit est confirmé ; détails cohérents pour les autres |
| Quatre tranches lues, 181 632 caractères au lieu de 181 633 | DÉCLARÉ SEULEMENT, indice fort | Écart signalé par l'IA elle-même, contre son intérêt |
| Empreintes | DÉCLARÉ SEULEMENT | Valeurs du serveur, présentées comme telles et non comme un recalcul |
| HTTP direct et A2A non joints (DNS) | LIMITE DITE | |
| Persistance non testée | LIMITE DITE | |
| Paramètre `cursor` absent | CONTREDIT pour le serveur | Le serveur l'annonce à la récolte. L'IA parle de son connecteur : il a pu garder un ancien schéma |

Écart d'un caractère, vérifié à la récolte : le serveur renvoie bien 1 633 caractères pour la dernière tranche, saut de ligne final compris. Le caractère a donc été perdu du côté de ChatGPT, ce qui rend probable l'hypothèse du saut de ligne donnée par l'IA.

La trace `keo=RÉEL` est conforme au §10.2 du maître si l'appel natif est retenu : elle désigne une action externe réellement exécutée.

Niveau proposé (additif 2) : **3**. Appel MCP confirmé. Persistance NON TESTÉE.
