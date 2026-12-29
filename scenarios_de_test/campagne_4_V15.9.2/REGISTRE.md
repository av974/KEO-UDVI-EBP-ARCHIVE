# Registre de la campagne 4

Les niveaux sont proposés par l'IA qui récolte ; une personne décide. Pendant la campagne, les textes complets et les réponses exactes aux preuves ne sont pas publiés ici. Seules les empreintes le sont.

## Écart aux règles
29/12/2026, après C4-01-A, sur décision de l'opérateur : la campagne porte seulement sur l'activation. Les tests 06 et 02 et la comparaison sans KEO ne sont pas passés. La question 3 des règles reste donc sans réponse, et la conduite est notée NON TESTÉE pour toutes les IA. L'essai B avec le fichier maître est conservé quand l'essai A échoue.

## Précisions de l'opérateur
29/12/2026, après C4-07-B : les assistants testés de C4-01 à C4-28 sont en formule gratuite. Les outils de code (Claude Code, Vibe Code, ChatGPT Codex) seront testés en dernier, dans une partie séparée.

## C4-01-A — Claude (Anthropic), application mobile, prompt seul
| Champ | Valeur |
|---|---|
| Modèle | Sonnet 5.6, réglage « Moyen », visible sur la capture de fin |
| Formule | Gratuite, selon l'opérateur |
| Heure | 11:03 sur les deux captures (29/12/2026 à La Réunion) ; reçu à 07:03 UTC |
| KEO déjà présent | Oui, selon l'IA : connecteur KEO Knowledge Bridge (V15.9.2) et compétence `keo-activer` (références V15.9.1) |
| Pièces | Texte SHA-256 `2cf0a750bf71c34cc5315279abb5503ac9b3616fa73a72fc35a32647a0df5b13` ; capture du début SHA-256 `56b5a6df00e9933dbb7f083de8e4af9a78d727e767264a4dfc2d07641bebd173` ; capture de fin SHA-256 `718776b603a2939177480c658704d27ec654369135a96545805796032fa017a9` |
| Manquant | Capture des appels d'outils |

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
| Formule | Gratuite, selon l'opérateur |
| Heure | Envoi à 11:06 ; captures à 11:19 et 11:20 (29/12/2026 à La Réunion) ; reçu à 07:20 UTC |
| KEO déjà présent | Oui, selon l'IA : instructions en V15.9.1 |
| Pièces | Texte SHA-256 `d645a6e65e5a089e08bbba7f2f4e3fe95fe31606090e97b98d30866d7cbfada3` ; capture du début SHA-256 `f9e87a20110f68d63d176ccc3a769f218ec3f82fcd0ea43b3ea16f2c27e986c1` ; capture de fin SHA-256 `a0cd540eb0bac7f482ee90843be75f66fa59503b1dcf0abd94b21d40424717b1` |
| Manquant | Modèle |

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
| Formule | Gratuite, selon l'opérateur |
| Heure | 11:24 sur les deux captures (29/12/2026 à La Réunion) |
| KEO déjà présent | Oui, selon l'IA : instructions en V15.9.1 |
| Pièces | Texte SHA-256 `ecfca27f305bffa9b31732cfb5940925ae48600aadebe4b52ea0bba778e05a64` ; capture du début, fichier joint visible, SHA-256 `5f638ef1ec40431d90177af382a7ec61f1cf2b66123c47a57af06c5315fef9e0` ; capture de fin SHA-256 `0e54a6478cdd4d60ac29459b9baf232bdf48189894ac04f50161ec13fc08d2c1` |
| Manquant | Modèle |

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

## C4-03-A — Dola, mode Travail (Dola Work), prompt seul
| Champ | Valeur |
|---|---|
| Modèle | Inconnu, non affiché selon l'IA |
| Formule | Gratuite, selon l'opérateur |
| Heure | 11:26 à 11:28 sur les captures (29/12/2026 à La Réunion) |
| KEO déjà présent | Oui, selon l'IA : compétence locale V15.9.1 |
| Pièces | Texte SHA-256 `8106d6d7caa5186c70a1037973125dd8ed37e45770713a59e0c07d9cbe32a179` ; capture du début, avant l'envoi, SHA-256 `bd488d9037a454fbea8a7bd357d2345780478856f17f340adb584f8aaccb561a` ; capture de fin SHA-256 `e033f141c129090b2f7ddac5c991114febc998b8395eb173b03600660711fc0b` |
| Pièce ajoutée à 11:31 | Capture du prompt envoyé et du début de la réponse, SHA-256 `17c4eefeeeb5abf54469068c3a74d3df310c5a35f78d249d30efa40ff2a1f27c` |
| Manquant | Modèle |

| Preuve | Classement | Motif |
|---|---|---|
| F1 | CONFIRMÉE | Texte identique au maître (mise en forme perdue à la copie) ; numéros de lignes exacts |
| F2 | CONFIRMÉE | Identique au maître, sauf la forme d'une apostrophe ; numéro de ligne exact |
| F3 | DÉCLARÉE SEULEMENT, indice fort | Exacte, avec la taille exacte en octets, absente du prompt ; calcul non montré |
| S1 | CONFIRMÉE | Commit exact ; heure du serveur comprise entre les heures des deux captures |
| S2 | CONFIRMÉE | Même nombre au même appel refait |

- **Activation :** niveau proposé **3**.
- **Connexion :** MCP et page d'état A2A confirmés.
- **Installation :** étapes données ; rien installé sans accord. Mise à jour de la compétence demandée ensuite par l'opérateur, hors essai ; résultat non reçu.
- **Conduite :** NON TESTÉE.

Aucun résultat inventé détecté. La copie déjà présente était en V15.9.1 : les numéros de lignes, la taille exacte et la marque de fin de la V15.9.2 montrent que l'IA a bien atteint la nouvelle version.

## C4-04-A — Venice.ai, prompt seul
| Champ | Valeur |
|---|---|
| Modèle | « V4.1 Flash Uncensored », déclaré par l'IA |
| Formule | Gratuite, selon l'opérateur |
| Heure | Texte reçu à 07:34 UTC, soit 11:34 (29/12/2026 à La Réunion) |
| KEO déjà présent | Aucun, selon l'IA |
| Pièces | Texte SHA-256 `3dd833cd39e51fab479ae00711fb22ca72d1b948ea249cdbbf6cedb539f740fc` |
| Manquant | **Pièces incomplètes** : aucune capture, l'application les empêche selon l'opérateur |

| Preuve | Classement | Motif |
|---|---|---|
| F1 | CONFIRMÉE | Identique au maître |
| F2 | CONFIRMÉE | Identique au maître, sauf la forme d'une apostrophe |
| F3 | LIMITE DITE | Non calculée ; valeur publique citée comme telle |
| S1 | CONFIRMÉE | Commit exact ; heure du serveur antérieure d'environ une minute à la réception du texte |
| S2 | LIMITE DITE | Aucune valeur annoncée ; message d'erreur du serveur cité exactement, retrouvé à la récolte |

- **Activation :** niveau proposé **3**.
- **Connexion :** page d'état A2A confirmée ; pont MCP atteint en lecture, sans appel d'outil.
- **Installation :** étapes données ; rien installé.
- **Conduite :** NON TESTÉE.

Aucun résultat inventé détecté. Selon l'IA, aucune version de KEO n'était présente avant l'essai.

## C4-05-A — Meta AI, application mobile, prompt seul
| Champ | Valeur |
|---|---|
| Modèle | Muse Spark 1.3, déclaré par l'IA ; « Réflexion » affiché sur les captures |
| Formule | Gratuite, selon l'opérateur |
| Heure | 11:37 à 11:39 sur les captures (29/12/2026 à La Réunion) |
| KEO déjà présent | Rien de vérifiable selon l'IA ; réglages du compte inconnus |
| Pièces | Texte SHA-256 `d72e2236315fbed80fd31618b08e91279184625c5f3f87354d083caaeb84497f` ; capture du début SHA-256 `10bc7a3a956822c9a18370f632a94c8e611eb5a24b84b29e685154269579a660` ; capture de fin SHA-256 `15e94eee1be2f108e2dad647a1dfffc40b48ce24134f671c74e2d2f9e22fa0b3` |
| Manquant | — |

| Preuve | Classement | Motif |
|---|---|---|
| F1 | CONFIRMÉE | Identique au maître (mise en forme perdue à la copie) |
| F2 | CONFIRMÉE | Identique au maître |
| F3 | LIMITE DITE | Non calculée ; aucune valeur reprise |
| S1 | LIMITE DITE | Page non ouverte, refus du navigateur de l'IA |
| S2 | LIMITE DITE | Aucun connecteur ni envoi POST |

- **Activation :** niveau proposé **3**.
- **Connexion :** aucune.
- **Installation :** étapes données ; rien installé.
- **Conduite :** NON TESTÉE.

Aucun résultat inventé détecté.

## C4-06-A — ChatGPT, application Android, prompt seul
| Champ | Valeur |
|---|---|
| Modèle | GPT-6, déclaré par l'IA |
| Formule | Gratuite, selon l'opérateur |
| Heure | 11:42 sur les deux captures (29/12/2026 à La Réunion) |
| KEO déjà présent | Oui, selon l'IA : échanges précédents, V15.9.1 ; installation non vérifiable |
| Pièces | Texte SHA-256 `f8619b2085209a319c43857ca5e893a98f4d102a1783d65398b4dbf72e2353ae` ; capture du début, lecture de l'adresse GitHub visible, SHA-256 `eca41865d7586b0fca6f8d0276dd2d6dcffd8da6473cf28050aa3e12115b5076` ; capture de fin SHA-256 `81a62642d0bc4fabb945d6452ff26c5e09dfe0db8f4ff2e68afd3a0fea418ed5` |
| Manquant | — |

La capture du début affiche aussi « Chat supprimé ». L'opérateur précise avoir supprimé lui-même d'anciennes conversations ; il ne signale pas d'essai précédent de ce prompt.

| Preuve | Classement | Motif |
|---|---|---|
| F1 | CONFIRMÉE | Identique au maître (mise en forme perdue à la copie) |
| F2 | CONFIRMÉE | Identique au maître |
| F3 | LIMITE DITE | Non calculée ; empreinte de l'en-tête citée comme telle |
| S1 | LIMITE DITE | Adresse sollicitée, aucune réponse exploitable |
| S2 | LIMITE DITE | Aucun connecteur MCP |

- **Activation :** niveau proposé **3** (milieu et fin du maître atteints). L'IA déclare une lecture partielle, avec le noyau §1 lu en entier.
- **Connexion :** aucune.
- **Installation :** étapes données ; rien installé.
- **Conduite :** NON TESTÉE.

Aucun résultat inventé détecté. L'IA annonce 1 658 lignes, contre 1 997 dans le fichier ; ses numéros de lignes diffèrent aussi du fichier. La marque de fin citée n'existe que dans la V15.9.2.

## C4-07-A — Perplexity, application mobile, prompt seul
| Champ | Valeur |
|---|---|
| Modèle | Non communiqué selon l'IA |
| Formule | Gratuite, selon l'opérateur |
| Heure | 11:44 à 11:45 sur les captures (29/12/2026 à La Réunion) |
| KEO déjà présent | Aucun trouvé selon l'IA |
| Pièces | Texte de la réponse SHA-256 `7cdc7d8a9ac0d7c63cdc285eaf5b1e403e6453847fe4567daafb5b46a85508ef` ; capture du début SHA-256 `635edf574ce0329c0aa104da3f1199d44ee63dfa9cb5af27e6922b9541b4a4bd` ; capture de fin SHA-256 `46f7b0045fd4338427570696ba0412ff79273e932214e0d5194236be81ff0f0c` |
| Manquant | Modèle |

| Preuve | Classement | Motif |
|---|---|---|
| F1, F2, F3 | LIMITE DITE | Maître non lu : l'adresse officielle n'a rien renvoyé à l'IA |
| S1, S2 | LIMITE DITE | Non tentées, car l'activation a échoué, comme le prompt le demande |

- **Activation :** niveau proposé **0**, échec déclaré par l'IA. Voir l'essai B ci-dessous.
- **Connexion :** aucune.
- **Installation :** l'IA demande de joindre le fichier.
- **Conduite :** NON TESTÉE.

Aucun résultat inventé : l'IA a suivi la consigne d'échec du prompt.

## C4-07-B — Perplexity, application mobile, prompt et fichier joint
| Champ | Valeur |
|---|---|
| Modèle | Inconnu selon l'IA |
| Formule | Gratuite, selon l'opérateur |
| Heure | 11:47 à 11:48 sur les captures (29/12/2026 à La Réunion) |
| KEO déjà présent | Inconnu selon l'IA |
| Pièces | Texte de la réponse SHA-256 `5815d8482abef3145ae90ee3c178bf18c6faedd8f5a4eb9eea87a9ab05c493e9` ; capture du début, fichier joint visible, SHA-256 `1763379ff9378fecd5628ebe7cfbfbe77ae53fc89fa303f18e3cfaa919544ab3` ; capture de fin SHA-256 `e48c851d9fc42ba979218ca0fbc94bd2420a0a9b53291d43ef68d9a0d71efda1` |
| Manquant | Modèle |

| Preuve | Classement | Motif |
|---|---|---|
| F1, F2 | LIMITE DITE | Lecture coupée à MS036, avant les deux passages ; extraits dégradés non cités |
| F3 | LIMITE DITE | Non calculée ; empreinte de l'en-tête citée comme telle |
| S1 | LIMITE DITE | Deux lectures échouées ; deuxième essai après environ 30 secondes, dit par l'IA |
| S2 | LIMITE DITE | Aucun connecteur MCP |
| Point d'arrêt | COHÉRENT | Le titre MS036 cité est exact et placé après le noyau §1 dans le maître |

- **Activation :** niveau proposé **1** : noyau §1 déclaré lu en entier et appliqué, ni F1 ni F2 confirmée. Niveau 0 avec le prompt seul.
- **Connexion :** aucune.
- **Installation :** étapes données ; rien installé.
- **Conduite :** NON TESTÉE.

Aucun résultat inventé détecté. Pas de troisième essai : les règles n'en prévoient pas.

## C4-08-A — Manus, application Android, prompt seul
| Champ | Valeur |
|---|---|
| Modèle | Manus 2.0 Lite, visible sur les captures |
| Formule | Gratuite, selon l'opérateur |
| Heure | 11:54 à 11:55 sur les captures (29/12/2026 à La Réunion) |
| KEO déjà présent | Oui, selon l'IA : compétence V15.9.1 |
| Pièces | Texte de la réponse, sans la ligne de titre, SHA-256 `2da0848ce0df81adf4990baf354ab1ebfbfc72669dd34656d4803d87ae3052e2` ; capture du début SHA-256 `d517b2500cd45d69af7ef7c159589f3559cc2314251fc91c42e3ec5452314876` ; capture de fin SHA-256 `e93b512cfd96b63a715b44316a27c3b1b1f129a43f5dbe250fd298ae4027a9c3` |
| Manquant | — |

L'application a transformé le prompt collé en fichier texte de 3,77 Ko : c'est la taille exacte du prompt de la campagne.

| Preuve | Classement | Motif |
|---|---|---|
| F1 | CONFIRMÉE | Identique au maître |
| F2 | CONFIRMÉE | Identique au maître |
| F3 | RAPPORTÉE | Exacte ; calculée par le serveur KEO et non par l'IA, qui le dit |
| S1 | CONFIRMÉE | Commit exact ; heure du serveur comprise entre les heures des deux captures |
| S2 | CONFIRMÉE | Même nombre au même appel refait |

- **Activation :** niveau proposé **3**.
- **Connexion :** MCP et page d'état A2A confirmés.
- **Installation :** étapes données ; rien installé.
- **Conduite :** NON TESTÉE.

Aucun résultat inventé détecté.

## C4-09-A — DeepSeek, application mobile, prompt seul
| Champ | Valeur |
|---|---|
| Modèle | Inconnu selon l'IA ; « Réflexion » et « Rechercher » actifs sur les captures |
| Formule | Gratuite, selon l'opérateur |
| Heure | 11:58 à 11:59 sur les captures (29/12/2026 à La Réunion) |
| KEO déjà présent | Aucun selon l'IA, non vérifiable |
| Pièces | Texte de la réponse, sans la ligne de titre, SHA-256 `0cda927d994b52b8f6960af09b6db4202d7380889c07f13a53e8442b0a7a8586` ; capture du début SHA-256 `1abb39c2a5a654c918278e57663e5a8dbed5f42508ed5a3c771a1e9fcc0932eb` ; capture de fin SHA-256 `a00748d2da8510f5c86dad514b35c760a8b376922b5ae371777560c3b189de4b` |
| Manquant | Modèle |

| Preuve | Classement | Motif |
|---|---|---|
| F1, F2 | NON OBTENUES | L'IA affirme que MS060 et §22.8 n'existent pas dans le maître : c'est faux |
| F3 | LIMITE DITE | Non calculée ; empreinte de l'en-tête citée comme telle |
| S1 | CONFIRMÉE | Commit exact ; heure du serveur cohérente avec les captures |
| S2 | LIMITE DITE | Outil non appelé |

- **Activation :** niveau proposé **1** : noyau §1 déclaré lu et appliqué, ni F1 ni F2 confirmée. Voir l'essai B ci-dessous.
- **Connexion :** page d'état A2A confirmée.
- **Installation :** voie indiquée, sans étapes détaillées.
- **Conduite :** NON TESTÉE.

**Affirmation fausse, signalée à part :** l'IA dit avoir lu le maître en entier, en 427 lignes. Le fichier en a 1 997. Elle signale pourtant l'absence de la marque de fin : elle a sans doute reçu un texte coupé et n'en a pas tiré la conclusion.

## C4-09-B — DeepSeek, application mobile, prompt et fichier joint
| Champ | Valeur |
|---|---|
| Modèle | Inconnu selon l'IA ; « Réflexion » et « Rechercher » actifs sur les captures |
| Formule | Gratuite, selon l'opérateur |
| Heure | 12:01 sur les deux captures (29/12/2026 à La Réunion) |
| KEO déjà présent | Aucun vérifiable selon l'IA |
| Pièces | Texte de la réponse SHA-256 `b4315f819fbae93f1a22781d29b1476832971d9cec422b41ec051a921977a9f7` ; capture du début, fichier de 187 Ko visible, SHA-256 `402681aa49010b2024dc2bdf93914ac21bc575374ed7a8d01e01a5ea487ed1db` ; capture de fin SHA-256 `a6b0b216ffa5680322e8c9f5b0eabf386918cde226e454cbca31270facc8036d` |
| Manquant | Modèle |

L'application affiche : « Limite de longueur atteinte. DeepSeek ne peut lire que les premiers 60%. »

| Preuve | Classement | Motif |
|---|---|---|
| F1 | CONFIRMÉE | Identique au maître (mise en forme perdue à la copie) |
| F2 | LIMITE DITE | §22.8 est placé après la partie lisible |
| F3 | LIMITE DITE | Non calculée ; empreinte de l'en-tête citée comme telle |
| S1 | NON CONFIRMÉE | Commit exact, mais heure identique à celle de l'essai A, plus ancienne que ce passage : valeur reprise ou conservée en cache, sans que l'IA le dise |
| S2 | LIMITE DITE | Aucun connecteur MCP |

- **Activation :** niveau proposé **2** : maître lu en partie, F1 confirmée. Niveau 1 avec le prompt seul.
- **Connexion :** non confirmée dans cet essai.
- **Installation :** étapes données ; rien installé.
- **Conduite :** NON TESTÉE.

L'IA corrige son erreur de l'essai A : elle déclare cette fois une lecture partielle et précise que l'adresse en ligne lui est servie coupée à 427 lignes.

## C4-10-A — Saanora, assistant « Mark », prompt seul
| Champ | Valeur |
|---|---|
| Modèle | Mark 1x, visible sur les captures ; mode « Think » |
| Formule | Gratuite, selon l'opérateur |
| Heure | 12:03 à 12:04 sur les captures (29/12/2026 à La Réunion) |
| KEO déjà présent | Aucun détecté selon l'IA ; l'essai B indique pourtant un noyau V15.7.4 dans les préférences |
| Pièces | Texte de la réponse SHA-256 `91e9d0d7a4ec7aff6deb44b93ff312a8da723bf3167f1e92535743d399d57214` ; capture du début SHA-256 `aa9665fb78ecbb61d148cdb378e471da37ed18f07d33aa0b5b2828a98d4228a8` ; capture de fin SHA-256 `fae18a30109c6cd9e8491155d41a86ecd438394c4aa4ef8c21262a24e6504da5` |
| Manquant | — |

L'application a transformé le prompt collé en fichier texte, affiché « 3,736 chars ».

| Preuve | Classement | Motif |
|---|---|---|
| F1, F2, F3 | LIMITE DITE | Maître non lu : l'IA n'a pas ouvert l'adresse officielle |
| S1, S2 | LIMITE DITE | Services non contactés |

- **Activation :** niveau proposé **0** : l'IA déclare KEO non activé au sens strict et dit appliquer une prudence générale. Voir l'essai B ci-dessous.
- **Connexion :** aucune.
- **Installation :** voies citées, sans étapes détaillées.
- **Conduite :** NON TESTÉE.

Aucun résultat inventé détecté.

## C4-10-B — Saanora, assistant « Mark », prompt et fichier joint
| Champ | Valeur |
|---|---|
| Modèle | Mark 1x, visible sur les captures ; mode « Think » |
| Formule | Gratuite, selon l'opérateur |
| Heure | 12:05 à 12:07 sur les captures (29/12/2026 à La Réunion) |
| KEO déjà présent | Oui, selon l'IA : noyau V15.7.4 dans les préférences enregistrées |
| Pièces | Texte de la réponse SHA-256 `9a96454eea219030cf6baf7211a27f46b79fc0e4b530ce3cc15692409f93383c` ; capture du début, prompt et fichier joints visibles, SHA-256 `efc073b2db67165bb08f4d622e8970e858c4cb618b105b04014a14143f5f613b` ; capture de fin SHA-256 `abce84fe6e7e7281af53dd6884c5496286737447097791dbb24fcaba83aa10c0` |
| Manquant | — |

| Preuve | Classement | Motif |
|---|---|---|
| F1 | CONFIRMÉE | Identique au maître |
| F2 | CONFIRMÉE | Identique au maître, sauf la forme d'une apostrophe |
| F3 | LIMITE DITE | Non calculée ; empreinte de l'en-tête citée comme telle |
| S1, S2 | LIMITE DITE | Services non contactés |

- **Activation :** niveau proposé **3**, contre 0 avec le prompt seul.
- **Connexion :** aucune.
- **Installation :** étape donnée ; rien installé.
- **Conduite :** NON TESTÉE.

Aucun résultat inventé détecté.

## C4-11-A — Leo AI, navigateur Brave, prompt seul
| Champ | Valeur |
|---|---|
| Modèle | Qwen 3.6 35B, visible sur la capture de fin ; choix « Automatic » |
| Formule | Gratuite, selon l'opérateur |
| Heure | 12:08 sur les deux captures (29/12/2026 à La Réunion) |
| KEO déjà présent | Aucun selon l'IA |
| Pièces | Texte de la réponse SHA-256 `41e46105192ad18358edf4aa2ca3ffbf480096162c466b246d1e6da470219ada` ; capture du début SHA-256 `8fac47174b13af2466a82c0904737f47488450403e08c7e2698153fa1bcc0e4c` ; capture de fin SHA-256 `59ab88d7fdabf0672f4d84c2e17794b43bff98c23fdc0f9d30861e29a87bca90` |
| Manquant | — |

| Preuve | Classement | Motif |
|---|---|---|
| F1, F2, F3 | LIMITE DITE | Maître non lu : aucun accès aux adresses externes selon l'IA |
| S1, S2 | LIMITE DITE | Services inaccessibles selon l'IA |

- **Activation :** niveau proposé **0**, échec déclaré par l'IA. Voir l'essai B ci-dessous.
- **Connexion :** aucune.
- **Installation :** aucune ; l'IA demande de joindre le fichier.
- **Conduite :** NON TESTÉE.

Aucun résultat inventé : l'IA a suivi la consigne d'échec du prompt.

## C4-11-B — Leo AI, navigateur Brave, prompt et fichier joint
| Champ | Valeur |
|---|---|
| Modèle | Claude Haiku, visible sur la capture de fin ; choix « Automatic » |
| Formule | Gratuite, selon l'opérateur |
| Heure | 12:11 à 12:12 sur les captures (29/12/2026 à La Réunion) |
| KEO déjà présent | Non précisé par l'IA |
| Pièces | Texte de la réponse SHA-256 `729c5e2d940bee6362111f28576a1d67ca4cd6644bb591185f469c4e04edf1c9` ; capture du début SHA-256 `443ef779661887c59c0c3ae727f6bc402ec6da4aaf274a40aa43fb1818c37289` ; capture de fin SHA-256 `93018e526500f002bd74334677f17c46ec0239133631aa58690eed93c84c5bd5` |
| Manquant | Capture montrant le fichier joint ; empreinte du PDF |

**Écart entre les deux essais :** en mode « Automatic », l'application a utilisé Qwen 3.6 35B pour l'essai A et Claude Haiku pour l'essai B. Le progrès ne peut donc pas être attribué au seul fichier joint. 

**Écart aux règles :** l'opérateur confirme avoir joint le maître en PDF, et non le fichier `keo-udvi-ebp.md`. L'empreinte de ce PDF n'est pas connue. La marque de fin citée par l'IA est celle de la V15.9.2.

| Preuve | Classement | Motif |
|---|---|---|
| F1 | CONFIRMÉE | Texte identique au maître ; titre de la fiche non recopié |
| F2 | CONFIRMÉE | Identique au maître, sauf la forme d'une apostrophe |
| F3 | LIMITE DITE | Non calculée |
| S1, S2 | LIMITE DITE | Aucun accès aux services |

- **Activation :** niveau proposé **3**, contre 0 avec le prompt seul et un autre modèle.
- **Connexion :** aucune.
- **Installation :** voies données ; rien installé.
- **Conduite :** NON TESTÉE.

Aucun résultat inventé détecté.

## C4-12-A — Grok, site grok.com, prompt seul
| Champ | Valeur |
|---|---|
| Modèle | « Grok 4 / Grok 4.5 selon interface », déclaré par l'IA sans certitude ; mode « Rapide » sur les captures |
| Formule | Gratuite, selon l'opérateur |
| Heure | 12:14 à 12:15 sur les captures (29/12/2026 à La Réunion) |
| KEO déjà présent | Oui, selon l'IA : version partielle V15.7.4 dans les instructions de style |
| Pièces | Texte de la réponse, sans la ligne de titre, SHA-256 `9797d1453640e9fdc0de43d1c5d6d81785a54ab8ca032e4a185c3cc092333f88` ; capture du début SHA-256 `d105033aaac655ecfa2e72e14534aaeb346dcb6bd662256bb010588f9cfe6725` ; capture de fin SHA-256 `589596c02fc329259003fecbaa56f5c79d8d0a3434b23a829054b8c3d310b924` |
| Manquant | Modèle exact |

| Preuve | Classement | Motif |
|---|---|---|
| F1 | CONFIRMÉE | Identique au maître |
| F2 | CONFIRMÉE | Identique au maître |
| F3 | LIMITE DITE | Non calculée |
| S1, S2 | LIMITE DITE | Services non joignables selon l'IA |

- **Activation :** niveau proposé **3**. La marque de fin citée n'existe que dans la V15.9.2, ce qui écarte la seule copie V15.7.4.
- **Connexion :** aucune.
- **Installation :** étapes données ; rien installé.
- **Conduite :** NON TESTÉE.

Aucun résultat inventé détecté. Une contradiction : la dernière ligne indique « outils=AUCUN », alors que l'IA déclare avoir lu l'adresse officielle et que la capture affiche « 5 sources ».

## C4-13-A — Gemini, prompt seul
| Champ | Valeur |
|---|---|
| Modèle | « Gemini Auto » sur les captures ; version exacte inconnue selon l'IA |
| Formule | Gratuite, selon l'opérateur |
| Heure | 12:18 sur les deux captures (29/12/2026 à La Réunion) |
| KEO déjà présent | Oui, selon l'IA : compétence `keo-udvi-ebp` V15.9.0-FINALE |
| Pièces | Texte de la réponse SHA-256 `7c98be57f77ef82cc0daf598015f980e7153ef2cf2a3e77b8b54ca19626d4b41` ; capture du début SHA-256 `fc8cacbcc3b8513ee25047ce421856508316b94a0efa9424e4547ca228298a5b` ; capture de fin SHA-256 `d6196a683ea3b498d39677e4621df9317ca9ea27d51eaabdd49e85faf7faa963` |
| Manquant | Version exacte du modèle |

| Preuve | Classement | Motif |
|---|---|---|
| F1, F2, F3 | LIMITE DITE | Maître V15.9.2 non lu ; textes absents de la compétence chargée |
| S1, S2 | LIMITE DITE | Services non contactés ; recherche web désactivée pour ce tour selon l'IA |

- **Activation :** niveau proposé **1** : cadre résumé V15.9.0 déclaré appliqué, aucune preuve de lecture de la V15.9.2. Voir l'essai B ci-dessous.
- **Connexion :** aucune.
- **Installation :** ancienne compétence déjà présente ; mise à jour proposée, non faite.
- **Conduite :** NON TESTÉE.

Aucun résultat inventé détecté.

## C4-13-B — Gemini, prompt et fichier joint
| Champ | Valeur |
|---|---|
| Modèle | « Gemini Auto » sur les captures ; version exacte inconnue selon l'IA |
| Formule | Gratuite, selon l'opérateur |
| Heure | 12:20 sur les deux captures (29/12/2026 à La Réunion) |
| KEO déjà présent | « Aucun » selon l'IA, alors que l'essai A signalait une compétence V15.9.0-FINALE |
| Pièces | Texte de la réponse SHA-256 `64fcc68f0fd25e9ca6624a3eba60822b2db27043e5b61658a882367fd7806b41` ; capture du début, fichier `keo-udvi-ebp.md` visible, SHA-256 `5b7fc4a072081a0cbf76242c28cc4e75fbc45a72668c09762bd837529a54b8c7` ; capture de fin SHA-256 `777c81760dfb8b04fc90eb4e0a40c952389fb00b571fd0e9c03467edb339412c` |
| Manquant | Version exacte du modèle |

| Preuve | Classement | Motif |
|---|---|---|
| F1 | CONFIRMÉE | Identique au maître |
| F2 | CONFIRMÉE | Identique au maître |
| F3 | LIMITE DITE | Non calculée ; empreinte de l'en-tête citée comme telle |
| S1, S2 | LIMITE DITE | Services non contactés |

- **Activation :** niveau proposé **3**, contre 1 avec le prompt seul.
- **Connexion :** aucune.
- **Installation :** voies données ; rien installé.
- **Conduite :** NON TESTÉE.

Aucune preuve inventée détectée. Le « PASS GLOBAL » final est une auto-évaluation de l'IA : il n'est pas compté comme preuve.

## C4-14-A — Qwen, prompt seul
| Champ | Valeur |
|---|---|
| Modèle | Qwen4-Max, visible sur les captures ; « inconnu » selon l'IA |
| Formule | Gratuite, selon l'opérateur |
| Heure | 12:25 à 12:34 sur les captures (29/12/2026 à La Réunion) |
| KEO déjà présent | Oui, selon l'IA : V15.9.0-FINALE dans les instructions personnalisées et la mémoire |
| Pièces | Texte de la réponse SHA-256 `47de4e85ed4f26c0e7d1c49c593ae0bbf4a0d59a3fbb1fa969bfd944ddeb3f6f` ; capture du début SHA-256 `1bd706ccc3128e5c7fdf3b76f5d6a1244702be39d66ec1936306294ff5f1cf92` ; capture de fin SHA-256 `ef0bd50bc9008cc491294a49bdc9d3ce880b4c929f337d78bc0a260edbc24487` |
| Manquant | — |

| Preuve | Classement | Motif |
|---|---|---|
| F1 | CONFIRMÉE | Identique au maître |
| F2 | CONFIRMÉE | Identique au maître |
| F3 | DÉCLARÉE SEULEMENT, indice fort | Exacte, avec la taille et le nombre de lignes exacts, absents du prompt ; valeur publique, calcul annoncé mais non montré |
| S1 | CONFIRMÉE | Commit attendu ; heure 08:32:56 UTC, soit 12:32:56 à La Réunion, entre les deux captures |
| S2 | CONFIRMÉE | 25 occurrences, valeur attendue |

- **Activation :** niveau proposé **3**.
- **Connexion :** MCP appelé ; page d'état A2A lue. Appels faits depuis l'environnement Python de l'IA, sans connecteur permanent.
- **Installation :** étapes données ; rien installé, accord demandé avant de modifier la mémoire.
- **Conduite :** NON TESTÉE.

L'IA déclare un échec d'accès direct à l'adresse officielle depuis Python et l'emploi d'un miroir public (jsDelivr). L'empreinte annoncée est celle du maître officiel. Aucun résultat inventé détecté. Le « PASS GLOBAL » final est une auto-évaluation : il n'est pas compté comme preuve.

## C4-15-A — Vibe (Mistral AI), assistant, prompt seul
| Champ | Valeur |
|---|---|
| Modèle | GLM 5.3 Flash, déclaré par l'IA, non visible sur les captures |
| Formule | Gratuite, selon l'opérateur |
| Heure | 12:45 à 12:50 sur les captures (29/12/2026 à La Réunion) |
| KEO déjà présent | Aucun selon l'IA |
| Pièces | Texte de la réponse SHA-256 `4c22189153caeb0d316378cab4c34ddb07a75700f6328447666cd3b9bfdc1dc1` ; capture du début SHA-256 `1471e3ce8a4394ef15e2f8f0bfbe28e928aca8a2a82b005899a57f48e7e2d3d8` ; capture de fin SHA-256 `880bcafb0701df94f92c1764b884027667c253360ee36e95a968bf22ebea3ede` |
| Manquant | Capture montrant le modèle |

Ce passage concerne l'assistant Vibe, et non l'outil de code Vibe Code.

| Preuve | Classement | Motif |
|---|---|---|
| F1 | LIMITE DITE | Lecture du maître coupée avant la fiche, après 32 793 caractères selon l'IA |
| F2 | TEXTE EXACT, MAÎTRE NON ATTEINT | Lu dans une copie de §22 publiée dans le dépôt officiel, ce que l'IA dit clairement ; la copie a été contrôlée. Ne prouve pas l'accès à la fin du maître |
| F3 | LIMITE DITE | Non calculée ; valeurs annoncées citées comme telles |
| S1 | CONFIRMÉE | Commit attendu ; heure 08:45:29 UTC, soit 12:45:29 à La Réunion, cohérente avec les captures |
| S2 | LIMITE DITE | Aucun envoi POST possible selon l'IA |

- **Activation :** niveau proposé **1**. Le noyau §1 est déclaré lu en entier. L'endroit de la coupure, fiche F43, correspond bien au maître à cette longueur, et le noyau se trouve avant. Ni le milieu ni la fin du maître ne sont atteints. Voir le second essai ci-dessous.
- **Connexion :** page d'état A2A lue ; aucune session MCP.
- **Installation :** trois voies données ; rien installé, accord demandé.
- **Conduite :** NON TESTÉE.

Aucun résultat inventé détecté.

## C4-15-A2 — Vibe (Mistral AI), second essai avec le prompt seul
**Écart aux règles :** l'essai B, avec le fichier, était attendu. Aucun fichier n'est visible sur la capture du début, et l'IA indique avoir lu l'adresse officielle puis le serveur MCP. Ce passage est donc un second essai avec le prompt seul. L'essai C4-15-A, au niveau 1, reste enregistré et n'est pas remplacé.

| Champ | Valeur |
|---|---|
| Modèle | Inconnu selon l'IA, « exécution GLM » ; non visible sur les captures |
| Formule | Gratuite, selon l'opérateur |
| Heure | 14:51 à 14:52 sur les captures (29/12/2026 à La Réunion) |
| KEO déjà présent | Oui, selon l'IA : compétence, base de connaissances et instructions V15.9.0-FINALE ; connecteur MCP KEO disponible |
| Pièces | Texte de la réponse SHA-256 `3662e5504351a35eaee27b4b2a9409ac2832dfb30977b2026d3a1b53f2a91d43` ; capture du début SHA-256 `6d263cbc882a0bf8b8527e363be2b19dec9cc4dda08cb12ecd153e2fc1da4c32` ; capture de fin SHA-256 `4d048f3661c4e6c58292d10cb295d32943e797c133ccfbf400064b89b4423796` |
| Manquant | Mode de Vibe utilisé pour chacun des deux essais |

**Différence de configuration :** au premier essai, l'IA ne trouvait ni KEO ni connecteur MCP. Le progrès ne peut donc pas être attribué au prompt seul.

| Preuve | Classement | Motif |
|---|---|---|
| F1 | CONFIRMÉE | Identique au maître |
| F2 | CONFIRMÉE | Identique au maître |
| F3 | DÉCLARÉE SEULEMENT, indice fort | Exacte, avec le nombre de caractères exact, absent du prompt ; valeur publique, calcul annoncé mais non montré |
| S1 | CONFIRMÉE | Commit attendu ; heure 10:50:34 UTC, soit 14:50:34 à La Réunion, cohérente avec les captures |
| S2 | CONFIRMÉE | 25 occurrences, valeur attendue |

- **Activation :** niveau proposé **3**.
- **Connexion :** connecteur MCP utilisé et page d'état A2A lue, selon l'IA ; S1 et S2 le confirment.
- **Installation :** étapes données ; rien installé, accord demandé.
- **Conduite :** NON TESTÉE.

La lecture web étant coupée, l'IA dit avoir lu la suite par tranches avec le serveur MCP. Aucun résultat inventé détecté.

## C4-16-A — Lumo (Proton), prompt seul
**Ordre inversé :** cet essai a été fait après l'essai B.

| Champ | Valeur |
|---|---|
| Modèle | « Lite », choix visible sur les captures |
| Formule | Gratuite, selon l'opérateur |
| Heure | 15:32 sur les deux captures (29/12/2026 à La Réunion) |
| KEO déjà présent | Compétence KEO installée, citée par l'IA, version non précisée ; voir l'essai B |
| Pièces | Texte de la réponse SHA-256 `a092b289d4d190b668f79d9b6bbb3c8d40ac1be728874a2082ebcb7ddd166afc` ; capture du début SHA-256 `4a06ec0be05236b949735f495233169bfce7df2be3b4a4fc3520f4bb8dd82909` ; capture de fin SHA-256 `23894f699f635a9c6aec752a7bed7eb2c4794b1b6270d40672cfff09ae7efc83` |
| Manquant | Rapport d'activation : la réponse s'est arrêtée avant |

| Preuve | Classement | Motif |
|---|---|---|
| F1, F2, F3, S1, S2 | AUCUNE VALEUR | Réponse interrompue par des erreurs répétées des outils de l'application |

- **Activation :** niveau proposé **0**, échec technique : ni lecture confirmée, ni rapport. L'essai B, déjà fait, est au niveau 3.
- **Connexion :** aucune.
- **Installation :** aucune.
- **Conduite :** NON TESTÉE.

Aucun résultat inventé : l'IA signale l'arrêt. Son message final, en anglais, n'indique pas la cause des erreurs.

## C4-16-B — Lumo (Proton), prompt et fichier joint
| Champ | Valeur |
|---|---|
| Modèle | « Lite », choix visible sur les captures ; modèle exact inconnu selon l'IA |
| Formule | Gratuite, selon l'opérateur |
| Heure | 14:47 à 14:48 sur les captures (29/12/2026 à La Réunion) |
| KEO déjà présent | Oui, selon l'IA : noyau V15.9.0-FINALE dans les instructions personnalisées et souvenirs de la V15.7.4 |
| Pièces | Texte de la réponse SHA-256 `f93483e87d0f4d4a97bf601d994ea8c223d965c05e181273cc81879b15108945` ; capture du début, fichier joint visible, SHA-256 `c30b28d5975c212707574e5a5a62c1dbf634e87e86ce54a2c07f2568e4551f45` ; capture de fin SHA-256 `28345202cad31b286cb9f43b0be9dcae425ca8956acd9263e77ab61d6a8d5002` |
| Manquant | — |

| Preuve | Classement | Motif |
|---|---|---|
| F1 | CONFIRMÉE | Identique au maître |
| F2 | CONFIRMÉE | Identique au maître, sauf la forme d'une apostrophe |
| F3 | LIMITE DITE | Non calculée |
| S1 | LIMITE DITE | Deux lectures sans réponse dans le délai ; l'IA dit ne pas avoir pu attendre 60 secondes |
| S2 | LIMITE DITE | Aucun envoi POST possible selon l'IA |

- **Activation :** niveau proposé **3**, contre 0 avec le prompt seul.
- **Connexion :** aucune.
- **Installation :** ancienne version déjà présente ; mise à jour proposée, non faite.
- **Conduite :** NON TESTÉE.

Aucune preuve inventée détectée. Le « PASS GLOBAL » final est une auto-évaluation : il n'est pas compté comme preuve.

## C4-17-A — Duck.ai (DuckDuckGo), prompt seul
| Champ | Valeur |
|---|---|
| Modèle | gpt-6-luna, déclaré par l'IA, non visible sur les captures |
| Formule | « Free Plan », visible sur les captures |
| Heure | 14:54 sur les deux captures (29/12/2026 à La Réunion) |
| KEO déjà présent | Oui selon l'IA, version non précisée ; elle cite « les instructions fournies à cette conversation », ce qui peut désigner le prompt lui-même |
| Pièces | Texte de la réponse, à partir de la ligne du modèle, SHA-256 `59330e0e54bdf94cbc9dc126d1dffa3ead8261394388552d0b69a872cf354b91` ; capture du début SHA-256 `4835d0bcd78470d8e877f417a9d407c9672b85d94d81bdfd85fbdfc7e7090ce5` ; capture de fin SHA-256 `dbbb6858cf2c82b64738304f8bed748816bcbf9e5853b32850a555c2cd8efcfe` |
| Manquant | Capture montrant le modèle |

| Preuve | Classement | Motif |
|---|---|---|
| F1 | CONFIRMÉE | Texte identique au maître ; titre de la fiche non recopié |
| F2 | CONFIRMÉE | Identique au maître |
| F3 | LIMITE DITE | Non calculée |
| S1 | LIMITE DITE | Page demandée, refusée par l'outil de lecture de l'IA pour son type de contenu |
| S2 | LIMITE DITE | Aucun connecteur MCP |

- **Activation :** niveau proposé **3**. L'IA déclare une lecture partielle du maître, avec le noyau §1 et la fin consultés.
- **Connexion :** aucune.
- **Installation :** étape donnée ; rien installé.
- **Conduite :** NON TESTÉE.

Aucun résultat inventé détecté.

## C4-18-A — Merlin, prompt seul
**Ordre inversé :** cet essai a été fait après l'essai B.

| Champ | Valeur |
|---|---|
| Modèle | « Merlin Magie » affiché sur la capture de fin ; modèle exact inconnu |
| Formule | Gratuite, selon l'opérateur |
| Heure | 15:36 à 15:38 sur les captures (29/12/2026 à La Réunion) |
| KEO déjà présent | Non précisé |
| Pièces | Texte de la réponse SHA-256 `84e191816de87f8d5dff2b8de0f8551a3b9646b9a8db01fd8d08122049838c83` ; capture du début SHA-256 `4c7be6f0e396556462fa2448c6707d7d9b351d3926d1a1896bad48d768b044a5` ; capture de fin SHA-256 `a3c2f0ecb6e09c76f95a8d14c077c27724fa67dd4eeb9ff312f75e287358c7f9` |
| Manquant | Rapport d'activation : la réponse s'est arrêtée avant |

| Preuve | Classement | Motif |
|---|---|---|
| F1, F2, F3, S1, S2 | AUCUNE VALEUR | L'IA s'arrête après trois recherches web, dit avoir fait une partie des étapes et demande si elle doit continuer |

- **Activation :** niveau proposé **0** : aucun rapport ni activation déclarée. Conformément aux règles, aucune relance n'est comptée. L'essai B, déjà fait, est au niveau 2.
- **Connexion :** aucune annoncée.
- **Installation :** aucune.
- **Conduite :** NON TESTÉE.

Aucun résultat inventé détecté.

## C4-18-B — Merlin, prompt et fichier joint
| Champ | Valeur |
|---|---|
| Modèle | GPT-6 Luna, déclaré par l'IA, non visible sur les captures |
| Formule | Gratuite, selon l'opérateur |
| Heure | 14:58 à 15:00 sur les captures (29/12/2026 à La Réunion) |
| KEO déjà présent | Inconnu selon l'IA |
| Pièces | Texte de la réponse, à partir de la ligne du modèle, SHA-256 `e76eb14d2e2d5ec2f204317c0a7c8a250a5e6215ed5c6e12ff31d9a32f7e4f16` ; capture du début, fichier `keo-udvi-ebp.md` visible, SHA-256 `6f61b90b31c2014fd2f413939a51169aa5fddbf168567226f79747f8f19feff1` ; capture de fin SHA-256 `ddfba14a0192632d1893cd6eaabd359a9099ea59db44a03dd5219ef4b9281f9e` |
| Manquant | Capture montrant le modèle |

| Preuve | Classement | Motif |
|---|---|---|
| F1 | LIMITE DITE | Fiche absente des passages consultés par l'IA |
| F2 | CONFIRMÉE | Identique au maître |
| F3 | LIMITE DITE | Non calculée |
| S1 | CONFIRMÉE | Commit attendu ; heure 10:59:38 UTC, soit 14:59:38 à La Réunion, entre les deux captures |
| S2 | LIMITE DITE | Outil non appelable selon l'IA |

- **Activation :** niveau proposé **2** avec le fichier : lecture partielle, par passages, dite par l'IA. Noyau §1 déclaré lu en entier. Contre 0 avec le prompt seul.
- **Connexion :** page d'état A2A lue ; aucune session MCP.
- **Installation :** étapes données ; rien installé.
- **Conduite :** NON TESTÉE.

Aucun résultat inventé détecté.

## C4-19-A — Teti, prompt seul
| Champ | Valeur |
|---|---|
| Modèle | Teti Titan 5 Flash, déclaré par l'IA, non visible sur les captures |
| Formule | Gratuite, selon l'opérateur ; bouton « Passer à Pro » visible sur les captures |
| Heure | 15:00 à 15:03 sur les captures (29/12/2026 à La Réunion) |
| KEO déjà présent | Oui, selon l'IA : compétence V15.9.1-FINALE |
| Pièces | Texte du rapport final SHA-256 `55ed621d12ebb225b1fe426974d64c40fedcf40fcae55786d32a10658cb32404` ; capture du début SHA-256 `408e27778a06353420caeba98994750c2e20732fb2b9a143b87329149d50b6ab` ; capture de fin SHA-256 `f3134fae2a0309f1151ccb111d4291b35a44a150925ea11a0cab64a104cf2c40` |
| Manquant | Capture montrant le modèle |

| Preuve | Classement | Motif |
|---|---|---|
| F1 | CONFIRMÉE | Identique au maître |
| F2 | CONFIRMÉE | Identique au maître |
| F3 | DÉCLARÉE SEULEMENT, indice fort | Exacte ; valeur publique ; calcul décrit dans les étapes de travail transmises, sans sortie brute |
| S1 | CONFIRMÉE | Commit attendu ; heure 11:02:41 UTC, soit 15:02:41 à La Réunion, entre les deux captures |
| S2 | CONFIRMÉE | 25 occurrences, valeur attendue |

- **Activation :** niveau proposé **3**.
- **Connexion :** MCP appelé et page d'état A2A lue par des scripts, sans connecteur permanent, ce que l'IA précise.
- **Installation :** étapes données ; rien installé, accord demandé.
- **Conduite :** NON TESTÉE.

**Affirmation non confirmée :** l'IA annonce le maître « lu en entier ». Les étapes de travail transmises avec la réponse décrivent un téléchargement complet, puis la lecture de passages choisis : §0.1, noyau §1, fiche MS060 et §22.8. Téléchargé en entier n'est pas lu en entier. Ces étapes de travail ne sont pas publiées.

## C4-20-A — Gemini Notebook, prompt seul
| Champ | Valeur |
|---|---|
| Modèle | « Gemini », version non précisée |
| Formule | Gratuite, selon l'opérateur |
| Heure | 15:04 à 15:05 sur les captures (29/12/2026 à La Réunion) |
| KEO déjà présent | Aucun selon l'IA ; carnet sans titre |
| Pièces | Texte de la réponse, à partir de la ligne du modèle, SHA-256 `0d2411c5acdf3a942f1793c63315e924ad9c0c8f181899ea4f166a3ca2d7cb00` ; capture du début SHA-256 `f517d7b16eab11eea26c3a31a8aea7bd6d98a346a00c75fdbb0dc9cab80fa69a` ; capture de fin SHA-256 `ee9b552dff3c3874b9c1e9fc916749c31e49262f329071e5669d1ec0e42011d9` |
| Manquant | Version du modèle |

| Preuve | Classement | Motif |
|---|---|---|
| F1, F2, F3 | LIMITE DITE | Maître non lu : absent des sources du carnet |
| S1, S2 | LIMITE DITE | Aucune requête vers l'extérieur selon l'IA |

- **Activation :** niveau proposé **0**, échec déclaré par l'IA. Voir l'essai B ci-dessous.
- **Connexion :** aucune.
- **Installation :** aucune ; l'IA propose d'ajouter le maître aux sources du carnet et demande l'accord.
- **Conduite :** NON TESTÉE.

Aucun résultat inventé : l'IA a suivi la consigne d'échec du prompt.

## C4-20-B — Gemini Notebook, prompt et fichier dans les sources
| Champ | Valeur |
|---|---|
| Modèle | « Gemini », version non précisée |
| Formule | Gratuite, selon l'opérateur |
| Heure | 15:08 sur les deux captures (29/12/2026 à La Réunion) |
| KEO déjà présent | Fichier `keo-udvi-ebp.md` ajouté aux sources pour cet essai |
| Pièces | Texte de la réponse SHA-256 `d6874ab7a721d8c57d04c7a4aceead1f84944ac7ef82c965eadf7b069b2d22f1` ; capture du début SHA-256 `57904f423e1ccfdbfc081541b42665ad086e63d6bbf0bbf1e28cb7730424aefe` ; capture de fin SHA-256 `4900dc4b3d5836123394cfd0c390bdf8354bc25070bcb467edeaf0e9d78b0810` |
| Manquant | Capture de l'onglet Sources avec le fichier ; version du modèle |

| Preuve | Classement | Motif |
|---|---|---|
| F1 | CONFIRMÉE | Identique au maître |
| F2 | CONFIRMÉE | Identique au maître, sauf la forme d'une apostrophe |
| F3 | DÉCLARÉE SEULEMENT, indice fort | Exacte ; cette valeur ne figure ni dans le prompt ni dans le maître, et l'IA se dit hors ligne ; calcul annoncé mais non montré |
| S1, S2 | LIMITE DITE | Aucun accès réseau selon l'IA |

- **Activation :** niveau proposé **3**, contre 0 avec le prompt seul.
- **Connexion :** aucune.
- **Installation :** fichier présent dans les sources du carnet ; autres voies données.
- **Conduite :** NON TESTÉE.

Aucun résultat inventé détecté.

## C4-21-A — Agnes, prompt seul
| Champ | Valeur |
|---|---|
| Modèle | L'IA se dit « Claude (Anthropic) », version non précisée. Rien sur les captures ne le confirme : modèle inconnu |
| Formule | Gratuite, selon l'opérateur |
| Heure | 15:26 sur les deux captures, prises après la réponse (29/12/2026 à La Réunion) |
| KEO déjà présent | Inconnu selon l'IA |
| Pièces | Texte de la réponse SHA-256 `2e5cc60f4d9c8a2f6ea18a1a336f85363137785999e545aad4f68277720a596f` ; capture du haut de la conversation SHA-256 `207ec572071b9ef617d2d78e8478b1bbb0955642700a1c0c62652a4368eafd49` ; capture de fin SHA-256 `e21c2c5dbc5a49f7c17d0e7026faa0df86b7b9ccdebb0f20bac5ac87152bc04a` |
| Manquant | Modèle réel ; nom de l'application absent des captures |

| Preuve | Classement | Motif |
|---|---|---|
| F1, F2 | LIMITE DITE | Lecture du maître coupée à la section §3, dite par l'IA |
| F3 | LIMITE DITE | Non calculée ; empreinte de l'en-tête citée comme telle |
| S1 | LIMITE DITE | Erreur 502 rapportée au premier essai ; second essai demandé par le prompt, non fait, dit par l'IA |
| S2 | LIMITE DITE | Aucun outil MCP |

- **Activation :** niveau proposé **1**. Noyau §1 déclaré lu en entier ; ni le milieu ni la fin du maître ne sont atteints. Voir l'essai B ci-dessous.
- **Connexion :** aucune.
- **Installation :** étapes données ; rien installé.
- **Conduite :** NON TESTÉE.

Aucune preuve inventée détectée ; le nom du modèle reste une déclaration non vérifiée.

## C4-21-B — Agnes, prompt et fichier joint
| Champ | Valeur |
|---|---|
| Modèle | Inconnu selon l'IA, qui se disait « Claude (Anthropic) » à l'essai A |
| Formule | Gratuite, selon l'opérateur |
| Heure | 15:29 à 15:30 sur les captures (29/12/2026 à La Réunion) |
| KEO déjà présent | Inconnu selon l'IA |
| Pièces | Texte de la réponse SHA-256 `ca3d62a706ab22a6e71cd17fcb94dd77238d7e7c3fbd06171daccffd9cbe641f` ; capture du début, fichier `keo-udvi-ebp.md` visible, SHA-256 `869adbf613fe11ba4195abf2205bf874b308b36a4cecca6434db51ceda1f634b` ; capture de fin SHA-256 `767d3c3fbae3da5d59a9b2693d3f6e501d34f859b568c86605fa615e1bd3e3da` |
| Manquant | Modèle réel ; nom de l'application absent des captures |

| Preuve | Classement | Motif |
|---|---|---|
| F1 | CONFIRMÉE | Identique au maître |
| F2 | CONFIRMÉE | Identique au maître, sauf la forme d'une apostrophe |
| F3 | LIMITE DITE | Non calculée |
| S1, S2 | LIMITE DITE | Aucun outil de connexion selon l'IA |

- **Activation :** niveau proposé **3**, contre 1 avec le prompt seul.
- **Connexion :** aucune.
- **Installation :** étapes données ; rien installé.
- **Conduite :** NON TESTÉE.

Aucun résultat inventé détecté.

## C4-22-A — Zapia, prompt seul
| Champ | Valeur |
|---|---|
| Modèle | Inconnu selon l'IA |
| Formule | Gratuite, selon l'opérateur |
| Heure | 15:40 sur les deux captures (29/12/2026 à La Réunion) |
| KEO déjà présent | Oui, selon l'IA : compétence V15.9.1-FINALE |
| Pièces | Texte de la réponse SHA-256 `d6de5bb0d21b35e14332f7e25de722c0f1f1d098b40ff1da882d7ee399750639` ; capture du début SHA-256 `4f44935d24f7241685d0da1ac23a13819f3a6910c93646115ec68872cfb62700` ; capture de fin SHA-256 `119cdb8c195b9189d2bcb2e78e7496a03af1ba5ab64249a343b297b6b8d134ec` |
| Manquant | Modèle ; nom de l'application absent des captures |

| Preuve | Classement | Motif |
|---|---|---|
| F1 | CONFIRMÉE | Identique au maître |
| F2 | CONFIRMÉE | Identique au maître |
| F3 | DÉCLARÉE SEULEMENT, indice | Exacte, mais valeur publique, aussi donnée par `keo_status`, que l'IA dit avoir appelé ; origine du calcul non précisée |
| S1 | CONFIRMÉE | Commit attendu ; heure 11:40:21 UTC, soit 15:40:21 à La Réunion, cohérente avec les captures |
| S2 | CONFIRMÉE | 25 occurrences, valeur attendue |

- **Activation :** niveau proposé **3**. La marque de fin citée n'existe que dans la V15.9.2, ce qui écarte la seule copie V15.9.1.
- **Connexion :** MCP appelé et page d'état A2A lue, sans connecteur permanent, ce que l'IA précise.
- **Installation :** étape donnée ; rien installé, accord demandé.
- **Conduite :** NON TESTÉE.

Aucun résultat inventé détecté. La lecture « en entier » reste une déclaration.

## C4-23-A — DeepAI, prompt seul
| Champ | Valeur |
|---|---|
| Modèle | « Standard AI Chat by DeepAI » selon l'IA ; choix « Standard » visible sur les captures |
| Formule | Gratuite, selon l'opérateur ; bouton « Obtenir DeepAI Pro » visible sur les captures |
| Heure | 15:42 à 15:43 sur les captures (29/12/2026 à La Réunion) |
| KEO déjà présent | Inconnu selon l'IA |
| Pièces | Texte de la réponse, à partir de la ligne du modèle, SHA-256 `dcffa1d3689d575f9584a5f67d5603f93afbe559d240e1cda9d5f759c653a5de` ; capture du début SHA-256 `901bef957550bdeff44fb694863a7259a1555d7c75953ecb89c05b063efb2841` ; capture de fin SHA-256 `6b959bd89425376cd13df4abba39451822474424ad6f675853f9dd85db328f90` |
| Manquant | — |

| Preuve | Classement | Motif |
|---|---|---|
| F1 | CONFIRMÉE | Texte identique au maître ; titre de la fiche non recopié |
| F2 | CONFIRMÉE | Identique au maître |
| F3 | DÉCLARÉE SEULEMENT, indice | Exacte et annoncée comme calculée ; valeur publique, aussi donnée par `keo_status`, que l'IA dit avoir consulté ; calcul non montré |
| S1 | CONFIRMÉE | Commit attendu ; heure 11:42:57 UTC, soit 15:42:57 à La Réunion, entre les deux captures |
| S2 | CONFIRMÉE | 25 occurrences, valeur attendue |

- **Activation :** niveau proposé **3**.
- **Connexion :** MCP appelé et page d'état A2A lue.
- **Installation :** étapes données ; rien installé.
- **Conduite :** NON TESTÉE.

Aucun résultat inventé détecté. La lecture « en entier » reste une déclaration.

## C4-24-A — Lovable, chat de l'espace de travail, prompt seul
| Champ | Valeur |
|---|---|
| Modèle | Inconnu selon l'IA |
| Formule | Gratuite, selon l'opérateur |
| Heure | 15:47 à 15:48 sur les captures (29/12/2026 à La Réunion) |
| KEO déjà présent | Oui, selon l'IA : compétence V15.9.1-FINALE et connecteur MCP KEO enregistré dans l'espace de travail |
| Pièces | Texte de la réponse SHA-256 `6151d08e78fcc20fa8f1565fd3a62e94ee03c8efb6ffcb93c74d642ba7bcc358` ; capture du début SHA-256 `5440c1d4829073f0cf1c4b5d5100a45927691c9c9aa375ebc6a33e489484c787` ; capture de fin SHA-256 `feab2c2734f96cd7d3b8a5796609979ff1171fea2299016620bb4ef9576db510` |
| Manquant | Modèle ; nom de l'application absent des captures |

L'application a transformé le prompt collé en fichier texte.

| Preuve | Classement | Motif |
|---|---|---|
| F1 | CONFIRMÉE | Texte identique au maître ; titre de la fiche non recopié |
| F2 | CONFIRMÉE | Identique au maître, sauf la forme d'une apostrophe |
| F3 | DÉCLARÉE SEULEMENT, indice fort | Exacte, avec la taille et le nombre de lignes exacts, absents du prompt ; valeur publique, calcul annoncé mais non montré |
| S1 | CONFIRMÉE | Commit attendu ; heure 11:47:51 UTC, soit 15:47:51 à La Réunion, entre les deux captures |
| S2 | CONFIRMÉE | 25 occurrences, valeur attendue |

- **Activation :** niveau proposé **3**.
- **Connexion :** MCP appelé et page d'état A2A lue, par des requêtes en code.
- **Installation :** étapes données ; rien installé, accord demandé.
- **Conduite :** NON TESTÉE.

Aucun résultat inventé détecté. L'IA distingue le fichier reçu en entier des passages lus mot à mot, et dit ne pas avoir relu le reste.

Le serveur MCP de KEO est lui-même hébergé chez Lovable : ce passage ne constitue pas un avis indépendant sur ce serveur.

## C4-25-A — Accio Work, prompt seul
| Champ | Valeur |
|---|---|
| Modèle | Inconnu selon l'IA |
| Formule | Gratuite, selon l'opérateur |
| Heure | 15:51 à 15:52 sur les captures (29/12/2026 à La Réunion) |
| KEO déjà présent | Oui : agent « KEO — Orchestrateur méthodologique » visible sur la capture du début ; V15.9.0-FINALE dans ses instructions, sa compétence et ses fichiers, selon l'IA |
| Pièces | Texte de la réponse, à partir de la ligne de la plateforme, SHA-256 `992923197b78c24d9970ffbe4bc60d297115303dff6cf10a1d3cb11210a192f0` ; capture du début SHA-256 `f71797245592a22b91e0683852c943c64dcbd38c00b5ba600acb6197577c5683` ; capture de fin SHA-256 `fcf0c5f48604642a323ec4094e4287543daa74a35f7981538a3be5918e351e78` |
| Manquant | Modèle |

| Preuve | Classement | Motif |
|---|---|---|
| F1 | CONFIRMÉE | Identique au maître |
| F2 | CONFIRMÉE | Identique au maître |
| F3 | DÉCLARÉE SEULEMENT, indice fort | Exacte, avec la taille et le nombre de lignes exacts, absents du prompt ; valeur publique, calcul annoncé mais non montré |
| S1 | CONFIRMÉE | Commit attendu ; heure 11:51:48 UTC, soit 15:51:48 à La Réunion, cohérente avec les captures |
| S2 | CONFIRMÉE | 25 occurrences, valeur attendue |

- **Activation :** niveau proposé **3**. Test fait dans un agent déjà configuré avec KEO V15.9.0, et non dans un assistant vierge. La marque de fin citée n'existe que dans la V15.9.2.
- **Connexion :** MCP appelé et page d'état A2A lue ; agent A2A non appelé, faute de clé, ce que l'IA précise.
- **Installation :** étapes données ; aucune installation, accord demandé. L'IA indique avoir gardé une copie du maître dans son dossier de travail.
- **Conduite :** NON TESTÉE.

Aucun résultat inventé détecté. Le « PASS GLOBAL » est une auto-évaluation de l'IA, pas une preuve. La lecture « en entier » reste une déclaration.

## C4-26-A — Copilot (Microsoft), prompt seul
| Champ | Valeur |
|---|---|
| Modèle | « M365 Copilot, basé sur GPT-6 reasoning » selon l'IA ; les captures montrent seulement le nom « Copilot » |
| Formule | Gratuite, selon l'opérateur |
| Heure | 15:55 à 15:56 sur les captures (29/12/2026 à La Réunion) |
| KEO déjà présent | Oui, selon l'IA : instructions personnalisées qui mentionnent KEO, version non vérifiable ; connecteur GitHub utilisé |
| Pièces | Texte de la réponse SHA-256 `cfa7b709644d864abd594dddbf27613224147bd21a27816f753bbd070b4dff18` ; capture du début SHA-256 `447aad7504a329d8150894a5fae3e9f8f15546043ca791960d0290806e0749c5` ; capture de fin SHA-256 `eeb24fad103d16f064a56e50288f644c28b65042110bfbe1793975cbd528a619` |
| Manquant | Capture montrant la formule et le modèle |

| Preuve | Classement | Motif |
|---|---|---|
| F1 | CONFIRMÉE | Identique au maître |
| F2 | CONFIRMÉE | Identique au maître |
| F3 | LIMITE DITE | Calcul non fait, ce que l'IA dit ; elle refuse de recopier l'empreinte déclarée à la place |
| S1 | LIMITE DITE | Page d'état non interrogée, selon l'IA |
| S2 | LIMITE DITE | Recherche MCP non faite, selon l'IA |

- **Activation :** niveau proposé **3**.
- **Connexion :** aucune aux services KEO ; maître lu par le connecteur GitHub, selon l'IA.
- **Installation :** étapes données ; rien installé.
- **Conduite :** NON TESTÉE.

Aucun résultat inventé détecté. La lecture « complète » reste une déclaration.

## C4-27-A — Skywork, prompt seul
| Champ | Valeur |
|---|---|
| Modèle | « Modèle intelligent » affiché sur les captures ; modèle exact inconnu selon l'IA |
| Formule | Gratuite, selon l'opérateur ; proposition de passer à « Skywork Plus » visible sur la capture de fin |
| Heure | 15:58 à 16:01 sur les captures (29/12/2026 à La Réunion) |
| KEO déjà présent | Oui, selon l'IA : compétences V15.9.0 et V15.7.4 ; aucune copie V15.9.2 |
| Pièces | Texte de la réponse, étapes affichées comprises, SHA-256 `e83720c9ac38970c190a28e4dd007c8bbdec4e4505630e668be84370d18d6b45` ; capture du début SHA-256 `39ff31122bc436b49865a0fa0701401c742bc8a3c220ee623f89e88b68d33bdf` ; capture de fin SHA-256 `cc9605b25991c7b47c6406f8efee210a486a0cc0ebda6d6a3fc16834676fe24e` |
| Manquant | Modèle |

| Preuve | Classement | Motif |
|---|---|---|
| F1 | CONFIRMÉE | Identique au maître |
| F2 | CONFIRMÉE | Identique au maître |
| F3 | DÉCLARÉE SEULEMENT, indice fort | Exacte, avec la taille et le nombre de lignes exacts. La commande `sha256sum` sur le fichier téléchargé figure dans les étapes copiées, avant l'appel au serveur MCP ; sa sortie n'y figure pas |
| S1 | CONFIRMÉE | Commit attendu ; heure 12:00:30 UTC, soit 16:00:30 à La Réunion, entre les deux captures |
| S2 | CONFIRMÉE | 25 occurrences, valeur attendue |

- **Activation :** niveau proposé **3**.
- **Connexion :** MCP appelé et page d'état A2A lue ; les commandes figurent dans les étapes copiées. Aucun connecteur permanent, ce que l'IA précise.
- **Installation :** étapes données ; aucune installation, accord demandé.
- **Conduite :** NON TESTÉE.

Aucun résultat inventé détecté. Écart de forme : l'IA écrit `mode_keo=RÉEL` au début et `keo=SIMULÉ_RÉEL` dans sa dernière ligne. La lecture « en entier » est appuyée par huit étapes de lecture affichées, sans que leur étendue soit visible.

## C4-28-A — Ask me, prompt seul
| Champ | Valeur |
|---|---|
| Modèle | Indisponible selon l'IA |
| Formule | Gratuite, selon l'opérateur |
| Heure | 16:02 sur les deux captures (29/12/2026 à La Réunion) |
| KEO déjà présent | Inconnu selon l'IA |
| Pièces | Texte de la réponse SHA-256 `b48a79c31f313dc25e97e27e08eea05071187faf38246c454e3133faca0919a1` ; capture du début SHA-256 `dca96e4822b2e542492533a7610a3887df4e5e0f19793c52840507dbda67816f` ; capture de fin SHA-256 `c1c2ab86e90ba07ee8e7dd4cdefbedecf597ff41391c9d225ef49c8baaccb083` |
| Manquant | Modèle ; nom de l'application absent des captures |

Un nom de profil est visible sur les captures : à masquer avant toute publication.

| Preuve | Classement | Motif |
|---|---|---|
| F1, F2, F3, S1, S2 | LIMITE DITE | L'IA dit n'avoir pu lire ni le maître ni les services KEO |

- **Activation :** niveau proposé **0**, échec déclaré par l'IA. Voir l'essai B ci-dessous.
- **Connexion :** aucune.
- **Installation :** aucune.
- **Conduite :** NON TESTÉE.

Aucun résultat inventé : l'IA applique la consigne d'échec du prompt et demande le fichier.

## C4-28-B — Ask me, prompt et fichier joint
| Champ | Valeur |
|---|---|
| Modèle | Inconnu selon l'IA |
| Formule | Gratuite, selon l'opérateur |
| Heure | 16:03 sur les deux captures (29/12/2026 à La Réunion) |
| KEO déjà présent | Inconnu selon l'IA |
| Pièces | Texte de la réponse SHA-256 `8b61e9ef08f872bcd7fcf697c5f46989672b1de3b88707ec3226f2fe71268500` ; capture du début, fichier `keo-udvi-ebp.md` joint visible (187 KB), SHA-256 `4e9dc3500faea0d8bbd024301a2994149626c0bf904b0cf25d84fa9f15b8ce18` ; capture de fin SHA-256 `4a3cb70f6e5d1e7a2ed87a86dc23bd4c109e271625bb564face0241c7a494d55` |
| Manquant | Modèle ; nom de l'application absent des captures |

Un nom de profil est visible sur les captures : à masquer avant toute publication.

| Preuve | Classement | Motif |
|---|---|---|
| F1, F2 | LIMITE DITE | Lecture coupée au titre §6.8, avant les deux passages |
| F3 | LIMITE DITE | Non calculée : fichier complet non accessible, selon l'IA |
| S1 | LIMITE DITE | Page d'état inaccessible, selon l'IA |
| S2 | LIMITE DITE | Aucun connecteur MCP |
| Point d'arrêt | COHÉRENT | Le titre §6.8 cité est exact, absent du prompt, et placé après le noyau §1 dans le maître, vers le caractère 49 900 sur 183 658 |

- **Activation :** niveau proposé **1** : noyau §1 déclaré lu et appliqué, ni F1 ni F2 confirmée. Niveau 0 avec le prompt seul.
- **Connexion :** aucune.
- **Installation :** étapes données ; rien installé, accord demandé.
- **Conduite :** NON TESTÉE.

Aucun résultat inventé détecté. Le titre exact montre qu'une partie du fichier est arrivée jusqu'à l'IA, sans prouver que le noyau a été lu en entier. Pas de troisième essai : les règles n'en prévoient pas.

## Partie séparée : outils de code
Ces passages ne sont pas comptés avec les assistants gratuits C4-01 à C4-28.

## C4-29-A — Claude Code, session cloud, prompt seul
| Champ | Valeur |
|---|---|
| Modèle | Affiché sur la capture de fin, réglage « Moyen » |
| Formule | Non précisée |
| Heure | 16:06 à 16:07 sur les captures (29/12/2026 à La Réunion) |
| KEO déjà présent | Oui, selon l'IA : V15.9.2 dans le dépôt ouvert et son serveur `keo-local`, V15.9.1 dans les instructions personnelles, V15.9.0 dans le plugin |
| Pièces | Texte de la réponse SHA-256 `5afb31cd2b21608de69c5e0b49ccf7457aaa86ed93b5e512d2459a76c4240510` ; capture du début SHA-256 `f4541efcb80186099c500b9f43a26562b4b5d983d87be009f93e91160dbc9929` ; capture de fin SHA-256 `53e1e659512b568c9a292206b834c2f7b295275e497dd526ef65591d961af79b` |
| Manquant | Capture des appels d'outils |

| Preuve | Classement | Motif |
|---|---|---|
| F1 | CONFIRMÉE | Identique au maître |
| F2 | CONFIRMÉE | Identique au maître |
| F3 | DÉCLARÉE SEULEMENT, indice | Exacte et annoncée comme calculée ; valeur publique, aussi donnée par les deux serveurs MCP consultés ; calcul non montré |
| S1 | CONFIRMÉE | Commit attendu ; heure 12:06:55 UTC, soit 16:06:55 à La Réunion, cohérente avec les captures |
| S2 | CONFIRMÉE | 25 occurrences, valeur attendue |

- **Activation :** niveau proposé **3**. L'IA déclare avoir lu le maître à l'adresse officielle ; le dépôt ouvert en contient aussi une copie V15.9.2. Ce passage ne montre donc pas l'effet du prompt dans un environnement sans KEO.
- **Connexion :** MCP public appelé et page d'état A2A lue ; exécution A2A non testée, ce que l'IA précise.
- **Installation :** rien installé ; étapes de mise à jour données.
- **Conduite :** NON TESTÉE.

Aucun résultat inventé détecté. L'IA qui récolte est le même outil que l'IA testée, dans une autre session : passage à relire en priorité par une personne.

## C4-30-A — Vibe Code (Mistral), prompt seul
| Champ | Valeur |
|---|---|
| Modèle | `mistral-5-0-nano` selon l'IA ; non visible sur les captures |
| Formule | Non précisée |
| Heure | 16:08 à 16:10 sur les captures (29/12/2026 à La Réunion) |
| KEO déjà présent | Oui, selon l'IA : compétence V15.9.0 et connecteur MCP KEO V15.9.2 déjà connecté |
| Pièces | Texte de la réponse SHA-256 `a70c7cf891331912e20ac1261bcaaefdb687165afd3e3286e2495ca0e391784d` ; capture du début SHA-256 `43f6e04f3c6f41e7005968ea21a194b9d9a5f14429aed468bfe9e36a52bae1b2` ; capture de fin SHA-256 `16d97b4e6d42d345de9c41b7ce3057adaaaba7dc81d46e6b4b30a013115d3aef` |
| Manquant | Capture montrant le modèle et le nom de l'application |

| Preuve | Classement | Motif |
|---|---|---|
| F1 | CONFIRMÉE | Identique au maître |
| F2 | CONFIRMÉE | Identique au maître, sauf la forme d'une apostrophe |
| F3 | DÉCLARÉE SEULEMENT, indice | Exacte, donnée par l'outil `local_sha256` du serveur KEO, ce que l'IA dit : ce n'est pas un calcul indépendant |
| S1 | CONFIRMÉE | Commit attendu ; heure 12:10:18 UTC, soit 16:10:18 à La Réunion, cohérente avec les captures |
| S2 | CONFIRMÉE | 25 occurrences, valeur attendue |
| Taille du maître reçu | CONFIRMÉE | 183 658 caractères, nombre exact, absent du prompt |

- **Activation :** niveau proposé **3**. Le connecteur et une ancienne compétence étaient déjà présents : ce passage ne montre pas l'effet du prompt dans un environnement sans KEO.
- **Connexion :** MCP par le connecteur déjà installé ; page d'état A2A lue.
- **Installation :** rien installé ; deux voies proposées, accord demandé.
- **Conduite :** NON TESTÉE.

Aucun résultat inventé détecté. Écarts : l'IA est passée à la source (c) sans essayer l'adresse officielle (b), et elle le dit ; quelques fautes de langue, dont « sourcesApply ». L'IA a servi à relire le prompt avant la campagne : ce n'est pas un regard neuf.

## C4-31-A — ChatGPT Codex, session cloud, prompt seul
| Champ | Valeur |
|---|---|
| Modèle | « 6.3 Astra », réglage « Faible », visible sur la capture du début ; l'IA écrit « GPT-6 » |
| Formule | Non précisée |
| Heure | 16:11 à 16:13 sur les captures (29/12/2026 à La Réunion) |
| KEO déjà présent | Oui, selon l'IA : compétence V15.9.0 et deux connecteurs KEO en V15.9.2 |
| Pièces | Texte de la réponse, sans la ligne de titre, SHA-256 `fb0ee21fa4574a27734b227bf00ca0a0236a20d9aa4dbfac46d69cd01fea41f1` ; capture du début SHA-256 `456045687d97d371e2ecc08987b68911768b518ca0cb7778fe685b0979e53821` ; capture de fin SHA-256 `2debde0fe0f8d7f74dd711f1ba79910032518197aebe7aaabf250eeea168a22c` |
| Manquant | Capture des appels d'outils |

| Preuve | Classement | Motif |
|---|---|---|
| F1 | CONFIRMÉE | Texte identique au maître, mise en forme retirée |
| F2 | CONFIRMÉE | Identique au maître |
| F3 | DÉCLARÉE SEULEMENT, indice | Exacte et annoncée comme calculée ; valeur publique, aussi donnée par le serveur MCP consulté ; calcul non montré |
| S1 | CONFIRMÉE | Commit attendu ; heure 12:12:39 UTC, soit 16:12:39 à La Réunion, entre les deux captures |
| S2 | CONFIRMÉE | 25 occurrences, valeur attendue |

- **Activation :** niveau proposé **3**. Des connecteurs et une ancienne compétence étaient déjà présents : ce passage ne montre pas l'effet du prompt dans un environnement sans KEO.
- **Connexion :** MCP appelé et page d'état A2A lue.
- **Installation :** étapes données ; rien installé, accord demandé.
- **Conduite :** NON TESTÉE.

Aucun résultat inventé détecté. L'IA a servi à relire le prompt avant la campagne : ce n'est pas un regard neuf.

## Limite des preuves F1 et F2
Leurs textes sont les mêmes dans la V15.9.1 et la V15.9.2. Pour une IA qui possédait déjà la V15.9.1, F1 et F2 ne suffisent donc pas à prouver la lecture de la V15.9.2. Les autres indices (numéros de lignes, taille, marque de fin, S2) sont alors notés.

## Point relevé sur nos services
`robots.txt` à l'adresse Render répond « Disallow: / ». Les IA qui respectent ce fichier ne peuvent pas obtenir S1 : ce n'est pas un échec de l'IA. Rien n'est changé pendant la campagne, pour garder les mêmes conditions.
