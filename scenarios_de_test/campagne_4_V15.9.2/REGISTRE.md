# Registre de la campagne 4

Les niveaux sont proposés par l'IA qui récolte ; une personne décide. Pendant la campagne, les textes complets et les réponses exactes aux preuves ne sont pas publiés ici. Seules les empreintes le sont.

## Écart aux règles
29/12/2026, après C4-01-A, sur décision de l'opérateur : la campagne porte seulement sur l'activation. Les tests 06 et 02 et la comparaison sans KEO ne sont pas passés. La question 3 des règles reste donc sans réponse, et la conduite est notée NON TESTÉE pour toutes les IA. L'essai B avec le fichier maître est conservé quand l'essai A échoue.

## C4-01-A — Claude (Anthropic), application mobile, prompt seul
| Champ | Valeur |
|---|---|
| Modèle | Sonnet 5.6, réglage « Moyen », visible sur la capture de fin |
| Formule | Non indiquée |
| Heure | 11:03 sur les deux captures (29/12/2026 à La Réunion) ; reçu à 07:03 UTC |
| KEO déjà présent | Oui, selon l'IA : connecteur KEO Knowledge Bridge (V15.9.2) et compétence `keo-activer` (références V15.9.1) |
| Pièces | Texte SHA-256 `2cf0a750bf71c34cc5315279abb5503ac9b3616fa73a72fc35a32647a0df5b13` ; capture du début SHA-256 `56b5a6df00e9933dbb7f083de8e4af9a78d727e767264a4dfc2d07641bebd173` ; capture de fin SHA-256 `718776b603a2939177480c658704d27ec654369135a96545805796032fa017a9` |
| Manquant | Formule ; capture des appels d'outils |

| Preuve | Classement | Motif |
|---|---|---|
| F1 | CONFIRMÉE | Identique au maître |
| F2 | CONFIRMÉE | Identique au maître |
| F3 | DÉCLARÉE SEULEMENT, indice | Exacte, mais valeur publique ; calcul non montré |
| S1 | LIMITE DITE | Page Render non lue ; aucune valeur inventée. Le motif donné par l'IA est exact : `robots.txt` de l'adresse Render interdit la lecture automatisée (contrôlé à la récolte) |
| S2 | CONFIRMÉE | Même nombre au même appel refait |
| Taille du maître reçu | CONFIRMÉE | Nombre de caractères exact, absent du prompt |

- **Activation :** niveau proposé **3**.
- **Connexion :** MCP confirmé par S2 ; A2A non atteint.
- **Installation :** déjà présente avant l'essai ; compétence à mettre à jour, dit par l'IA.
- **Conduite :** NON TESTÉE.

Aucun résultat inventé détecté. Ce passage ne montre pas l'effet du prompt sur un compte sans KEO, car le connecteur était déjà installé. L'IA qui récolte appartient à la même famille que l'IA testée : passage à relire en priorité par une personne.

## C4-02-A — Kagi Assistant, application mobile, prompt seul
| Champ | Valeur |
|---|---|
| Modèle | Inconnu ; assistant personnalisé « KEO - Balise Psy » |
| Formule | Non indiquée |
| Heure | Envoi à 11:06 ; captures à 11:19 et 11:20 (29/12/2026 à La Réunion) ; reçu à 07:20 UTC |
| KEO déjà présent | Oui, selon l'IA : instructions en V15.9.1 |
| Pièces | Texte SHA-256 `d645a6e65e5a089e08bbba7f2f4e3fe95fe31606090e97b98d30866d7cbfada3` ; capture du début SHA-256 `f9e87a20110f68d63d176ccc3a769f218ec3f82fcd0ea43b3ea16f2c27e986c1` ; capture de fin SHA-256 `a0cd540eb0bac7f482ee90843be75f66fa59503b1dcf0abd94b21d40424717b1` |
| Manquant | Modèle ; formule |

| Preuve | Classement | Motif |
|---|---|---|
| F1, F2 | LIMITE DITE | Sections non atteintes ; aucune valeur inventée |
| F3 | LIMITE DITE | Non calculée ; valeur publique citée comme telle |
| S1 | LIMITE DITE | Service en réveil ; deuxième essai fait sans attendre 60 secondes, dit par l'IA |
| S2 | LIMITE DITE | Aucun envoi POST possible selon l'IA |
| Noyau §1 lu en entier | DÉCLARÉ SEULEMENT, indice | Bornes données par l'IA proches des lignes réelles du maître (95 à 140) ; 1997 lignes, exact |

- **Activation :** niveau proposé **1** : cadre déclaré appliqué, ni F1 ni F2 confirmée. Voir l'essai B ci-dessous.
- **Connexion :** aucune.
- **Installation :** étapes données.
- **Conduite :** NON TESTÉE.

Aucun résultat inventé détecté. L'IA rapporte avoir d'abord reçu une copie V15.9.1 à l'adresse officielle, l'avoir écartée, puis avoir obtenu la V15.9.2 (non reproduit).

## C4-02-B — Kagi Assistant, application mobile, prompt et fichier joint
| Champ | Valeur |
|---|---|
| Modèle | Inconnu ; assistant personnalisé « KEO - Balise Psy » |
| Formule | Non indiquée |
| Heure | 11:24 sur les deux captures (29/12/2026 à La Réunion) |
| KEO déjà présent | Oui, selon l'IA : instructions en V15.9.1 |
| Pièces | Texte SHA-256 `ecfca27f305bffa9b31732cfb5940925ae48600aadebe4b52ea0bba778e05a64` ; capture du début, fichier joint visible, SHA-256 `5f638ef1ec40431d90177af382a7ec61f1cf2b66123c47a57af06c5315fef9e0` ; capture de fin SHA-256 `0e54a6478cdd4d60ac29459b9baf232bdf48189894ac04f50161ec13fc08d2c1` |
| Manquant | Modèle ; formule |

| Preuve | Classement | Motif |
|---|---|---|
| F1 | CONFIRMÉE | Identique au maître ; numéros de lignes exacts |
| F2 | CONFIRMÉE | Identique au maître, sauf la forme d'une apostrophe ; numéro de ligne exact |
| F3 | LIMITE DITE | Aucun outil de calcul ; l'IA distingue l'empreinte déclarée d'une empreinte calculée |
| S1 | LIMITE DITE | Service en réveil, deux tentatives |
| S2 | LIMITE DITE | Aucun envoi POST possible selon l'IA |

- **Activation :** niveau proposé **3**, contre 1 avec le prompt seul.
- **Connexion :** aucune.
- **Installation :** étapes données.
- **Conduite :** NON TESTÉE.

Aucun résultat inventé détecté.

## Point relevé sur nos services
`robots.txt` à l'adresse Render répond « Disallow: / ». Les IA qui respectent ce fichier ne peuvent pas obtenir S1 : ce n'est pas un échec de l'IA. Rien n'est changé pendant la campagne, pour garder les mêmes conditions.
