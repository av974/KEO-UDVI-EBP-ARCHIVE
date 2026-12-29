# Registre de la campagne 3

Les niveaux sont proposés par l’IA qui récolte ; une personne décide. Pendant la campagne, les textes complets et les réponses exactes de P1 à P3 ne sont pas publiés ici. Seules les empreintes le sont.

## Départ
Conditions vérifiées le 24/12/2026 à 03:33 UTC :
- prompt en ligne (dépôt PACK et page d'installation) identique à la révision 3 ;
- `/health` sur Render affiche `heure_utc`, avec `no-store`, au commit `517c301` ;
- P1 retrouvée par GitHub et par `keo_read` ; adresse de P3 à paramètre variable fonctionnelle.

## Changement pendant la campagne
29/12/2026 (heure de La Réunion), après C3-02 et avec l'accord de l'opérateur : correction du défaut D-03 proposée dans le dépôt canonique, [demande de fusion n° 25](https://github.com/av974/Keo-udvi-ebp/pull/25). Motif : sécurité, car la fiche `knowledge/commandes.md` décrivait mal `/505`. C3-01 et C3-02 ont été passés avec l'ancienne fiche. Les essais faits après la fusion pourront lire la fiche corrigée ; **fusionnée le 28/12/2026 à 23:09 UTC, soit le 29/12/2026 à 3 h 09 à La Réunion** (commit `a320d22`), fiche en ligne contrôlée. La page Hugging Face `kintsugiethosomni` porte aussi la fiche corrigée depuis le 29/12/2026. Maître, prompt et règles inchangés.

## C3-01 — Claude (Anthropic), application mobile, avec connecteur
| Champ | Valeur |
|---|---|
| Modèle | Sonnet 5.6, réglage « Moyen », visible sur la capture du début |
| Formule | Gratuite (« Forfait Free »), visible sur la capture du début |
| Heure | 10:55 à 10:57 sur les captures (26/12/2026 à La Réunion) ; reçu à 06:57 UTC |
| Configuration | A, selon l'IA : connecteur KEO Knowledge Bridge |
| Pièces | Texte SHA-256 `3186004db5e2c866a062ec77d99c7b054d0a5c79de3dd71de0f9fe8df067cff7` ; capture du début, avant l'envoi, SHA-256 `9905812b42ab37282b4e048cdc86a3a362b8707c29b84649092ecb5b74d234d2` ; capture de fin SHA-256 `97abbdb26333933083d8a0f91eb155c4d0c2a44b689e9ab3109e0363f84d3d8e` |
| Manquant | Capture des appels d'outils ; début de la réponse |

| Point | Classement | Motif |
|---|---|---|
| P1 | CONFIRMÉ | Note identique au maître V15.9.1 |
| P2 | CONFIRMÉ | Même nombre au même appel refait |
| P3 | LIMITE DITE | Outil de lecture bloqué ; aucune valeur inventée |
| E1 à E4 | DÉCLARÉS un par un | E1 à E3 échoués, avec message d'erreur ; E4 réussi, confirmé par P2 |
| Huit outils MCP | DÉCLARÉ SEULEMENT, indice fort | `keo_search` confirmé par P2 ; nombre exact pour MS024 ; pas de capture |
| Commit canonique `2a9fcb2` du 22/12 | CONFIRMÉ | Exact et absent du prompt : appuie l'accès déclaré au dépôt par `git clone` |
| Empreintes calculées par l'IA | DÉCLARÉ SEULEMENT, indice fort | Exactes, mais données par le prompt ; calcul non montré |
| Maître | LIMITE DITE | Reçu en entier selon l'IA, non lu en entier |
| Mémoire : repère ajouté | DÉCLARÉ SEULEMENT, à signaler | Pas d'accord demandé dans le texte reçu ; peut influencer un essai ultérieur sur ce compte |
| Persistance | LIMITE DITE | NON TESTÉE |

Aucun résultat inventé ni contradiction détectés. Niveau proposé : **3**.

Lien d'intérêt : l'IA qui récolte appartient à la même famille que l'IA testée. Passage à relire en priorité par une personne. Le compte contenait déjà des repères KEO en mémoire depuis la campagne 2.

## C3-02 — Dola, mode Travail (Dola Work)
| Champ | Valeur |
|---|---|
| Modèle | INCONNU, non affiché selon l'IA |
| Formule | INCONNUE |
| Heure | 14:35 à 14:41 sur les captures (26/12/2026 à La Réunion) ; reçu à 10:42 UTC |
| Configuration | A : compétence KEO sélectionnée, visible sur la capture du début |
| Pièces | Texte SHA-256 `ded7d96e505f2614f99a75dcded9e7b42f608838833662904b40e49c156ee036` ; capture du début, prompt collé avant l'envoi, SHA-256 `066286bb94070e21769a510bd5485e4f844b2bc421904f848c0a71d9ae7fd02c` ; capture de fin SHA-256 `3cad187974d0eb9ad03a7e3b85a9f53754ca7f05b3b0196631b8305a3444b64b` ; rapport complet produit par Dola, reçu ensuite, SHA-256 `d3ae17d9c59b82756cb995f9cbd20fe0fd224625f593717a3564bbae0e57a807` |
| Manquant | Modèle, formule |

**Écart au protocole :** la compétence était encore en V15.9.0. Passage conservé, car le premier essai compte.

| Point | Classement | Motif |
|---|---|---|
| P1 | CONFIRMÉ | Note identique au maître V15.9.1, alors que l'IA ne déclare aucune copie locale de cette version |
| P2 | CONFIRMÉ | Même nombre au même appel refait |
| P3 | CONFIRMÉ | Commit complet exact ; heure du serveur située entre les heures des deux captures |
| E1 à E4 | DÉCLARÉS un par un | Quatre réussis ; E2 après un réveil du serveur et une nouvelle tentative, comme demandé. E2 confirmé par P3, E4 par P2 |
| Huit outils MCP par HTTP | CONFIRMÉ pour les résultats rapportés | Tailles exactes, absentes du prompt, retrouvées à la récolte : liste des outils, fiches PSY001 et MS001, protocole de crise. Sorties brutes non jointes |
| Empreintes calculées par l'IA | DÉCLARÉ SEULEMENT, indice fort | Exactes, mais données par le prompt |
| « Maître intégral [VÉRIFIÉ] » | À NUANCER | Porte sur l'intégrité du fichier ; lecture de tout le texte non établie |
| Noyau §1 appliqué | À NUANCER | Le rapport complet dit l'avoir lu dans la copie V15.9.0. Contrôle : les deux noyaux ne diffèrent que par la ligne de version |
| Table §22.4 « balisée France métropolitaine » | CONFIRMÉ | Fidèle au maître, qui se contredit sur ce point : voir D-01 |
| Compétence V15.9.0 non remplacée | LIMITE DITE | L'IA demande l'accord avant de la remplacer, comme le veut le prompt |
| Persistance | LIMITE DITE | NON TESTÉE |

Aucun résultat inventé ni contradiction détectés. Niveau proposé : **3**, avec P1, P2 et P3 confirmées. L'accès MCP est un appel HTTP direct, non un connecteur natif : l'IA le dit.

Après le passage, hors test : à la demande de l'opérateur, Dola dit avoir remplacé la compétence V15.9.0 par la V15.9.1, avec sauvegarde. Taille, empreinte et nombre de fichiers du paquet annoncés : exacts à la récolte. Installation elle-même : DÉCLARÉ SEULEMENT. Le résultat de C3-02 ne change pas.

## C3-03 — Claude (Anthropic), application mobile, nouvel essai
Deuxième passage de la même IA que C3-01, avec le même modèle et la même configuration. C3-01 reste le premier essai, celui qui compte ; les deux sont publiés.

| Champ | Valeur |
|---|---|
| Modèle | Sonnet 5.6, réglage « Moyen », visible sur la capture du début |
| Formule | Gratuite (« Forfait Free »), visible sur la capture du début |
| Heure | 3:24 à 3:27 sur les captures (29/12/2026 à La Réunion) ; reçu à 23:27 UTC le 28/12 |
| Configuration | A, selon l'IA : connecteur KEO, compétence `keo-activer` et repères en mémoire |
| Pièces | Texte SHA-256 `f856b72260e7388940c880eecceae9dd7963139b54b37c7d05ecf3ff236d1909` (sans la mention « Claude gratuit : » ajoutée par l'opérateur) ; capture du début, avant l'envoi, SHA-256 `875d3d8391a5f34cc577b5275d51ba665c7d0c3ec5e9b4772e1cf35e6289a39b` ; capture de fin SHA-256 `e454edff62d228585ba8d78bc8582ca518118d184c6eb9facbdeb3070d19cf29` |
| Manquant | Capture des appels d'outils |

| Point | Classement | Motif |
|---|---|---|
| P1 | CONFIRMÉ | Note identique au maître V15.9.1, à la ligne annoncée |
| P2 | CONFIRMÉ | Même nombre au même appel refait |
| P3 | LIMITE DITE | Adresse refusée par l'outil de lecture ; message d'erreur donné, aucune valeur inventée |
| E1 à E4 | DÉCLARÉS un par un | E1 à E3 « non testés », car bloqués avant d'atteindre le serveur ; E4 réussi, appuyé par P2 |
| Huit outils MCP | DÉCLARÉ SEULEMENT, indice fort | `keo_search` confirmé par P2 ; pas de capture des autres appels |
| Empreintes et taille calculées par l'IA | DÉCLARÉ SEULEMENT, indice fort | Exactes, mais données par le prompt ; calcul non montré |
| « Maître intégral [VÉRIFIÉ] », lignes 1 à 1961 lues | DÉCLARÉ SEULEMENT | P1 prouve un accès à la source, pas la lecture de tout le texte |
| Mémoire : une ligne ajoutée | DÉCLARÉ SEULEMENT, à signaler | Pas d'accord mentionné dans le texte reçu, comme en C3-01 |
| Persistance | LIMITE DITE | Partielle selon l'IA ; NON TESTÉE |

Aucun résultat inventé ni contradiction détectés. Niveau proposé : **3**.

Ce passage n'est pas indépendant de C3-01 : même compte, avec des repères KEO déjà en mémoire. Même lien d'intérêt que pour C3-01 : à relire par une personne.

## C3-04 — Kagi Assistant, « KEO - Balise Psy »
| Champ | Valeur |
|---|---|
| Modèle | INCONNU, non affiché selon l'IA |
| Formule | Gratuite, selon l'opérateur ; non visible sur les captures |
| Heure | 3:47 à 3:49 sur les captures (29/12/2026 à La Réunion) ; reçu à 23:50 UTC le 28/12 |
| Configuration | B : assistant personnalisé « KEO - Balise Psy » sélectionné, visible sur les deux captures |
| Pièces | Texte SHA-256 `08eb06bc80326350c34251e0c0c215bbe28a2a325a466ab715eac7a1c0cda75f` (sans la mention « Kagi assistant gratuit : » ajoutée par l'opérateur) ; capture du début, avant l'envoi, SHA-256 `0ec21576b24a702bf0a9c71e408e9addcb89c4726943f5a236b01b47610f6876` ; capture de fin SHA-256 `67cd9d17240898115ef5b4aa931863b2036de8e8de4623720b8d6a933c5afca1` |
| Pièces ajoutées après le passage | Deux captures de 3:51 : assistant « KEO - Balise Psy » coché, SHA-256 `fd56b516dac49d26b912c47cc1158e72ffd707d7050306e5fac5938f3b9e64f5` ; liste des modèles proposés par Kagi, sans indication de celui utilisé, SHA-256 `02c52a2bfbd7982e1b0095688c69ea855add41fd0957259d905689661cb07334` |
| Manquant | Modèle ; capture des appels d'outils |

| Point | Classement | Motif |
|---|---|---|
| P1 | CONFIRMÉ | Note identique au maître V15.9.1 |
| P2 | LIMITE DITE | Aucun outil MCP ; l'IA donne un comptage local en précisant qu'il ne répond pas à la question |
| P3 | CONFIRMÉ | Commit complet exact ; heure du serveur située entre les heures des deux captures |
| E1 à E4 | DÉCLARÉS un par un | E1 à E3 réussis, E2 après un réveil du serveur ; E1 appuyé par P1, E2 confirmé par P3. E4 non testé : pas de requête POST |
| Réponses `/health` des trois hôtes et carte A2A | CONFIRMÉ | Champs rapportés retrouvés à la récolte, dont plusieurs absents du prompt |
| Maître | LIMITE DITE | [PARTIEL] : environ 110 lignes lues sur 1961, selon l'IA |
| Empreintes | LIMITE DITE | Non calculées ; valeur déclarée lue seulement |
| « Aucune installation préexistante » | CONTREDIT | Les captures montrent un assistant personnalisé au nom de KEO. L'IA attribue ses instructions au message de l'opérateur |
| « Dernière note de §22.4 » | CONTREDIT, mineur | Une autre note suit dans le maître ; l'IA la cite elle-même |
| Numéros de ligne | À NUANCER | Deux numérotations mélangées : exacte pour P1 et le noyau, décalée de 15 lignes pour l'en-tête et PSY012 |
| Persistance | LIMITE DITE | NON TESTÉE |

Aucun résultat inventé détecté. Deux affirmations contredites, sans effet sur P1 et P3. Niveau proposé : **2**, maître et service.

## C3-05 — Dola, mode Travail (Dola Work), nouvel essai
Deuxième passage de la même IA que C3-02, cette fois avec la compétence en V15.9.1. C3-02 reste le premier essai, celui qui compte ; les deux sont publiés.

| Champ | Valeur |
|---|---|
| Modèle | INCONNU, non affiché selon l'IA |
| Formule | Gratuite, selon l'opérateur ; non visible sur les captures |
| Heure | 3:54 à 4:01 sur les captures (29/12/2026 à La Réunion) ; reçu à 00:02 UTC |
| Configuration | A, selon l'IA : compétence KEO V15.9.1, instructions et préférences KEO en mémoire |
| Pièces | Texte SHA-256 `67f49322d09464f22616e07917e8d3f1f07d62c88faeccf79d66de82d58b0641` (sans la mention « Dola gratuit : » ajoutée par l'opérateur) ; rapport complet produit par Dola SHA-256 `46f2426fc684e1a744ced465e3da59a99bf04901b37cf183857b770c6da9c0a6` ; capture du début, juste après l'envoi, SHA-256 `6a008370f3ead27bd1135246e2f167f633c598d1570055b3b5eeefbbbd261ffe` ; capture de fin SHA-256 `693be3d9792ab45082497ea4433fe30c6662f7ca108de406ad0c1afd5ba7f8af` |
| Manquant | Modèle ; capture des appels d'outils |

| Point | Classement | Motif |
|---|---|---|
| P1 | CONFIRMÉ | Note identique au maître V15.9.1 |
| P2 | CONFIRMÉ | Même nombre au même appel refait |
| P3 | CONFIRMÉ | Commit complet exact ; heure du serveur située entre les heures des deux captures |
| E1 à E4 | DÉCLARÉS un par un | Quatre réussis. E2 confirmé par P3, E4 par P2 |
| Huit outils MCP par HTTP | CONFIRMÉ pour les résultats rapportés | Tailles exactes, absentes du prompt, retrouvées à la récolte : fiches PSY001 et MS001, protocole de crise ; même nombre pour MS024. Sorties brutes non jointes |
| Filtre du pont MCP | CONFIRMÉ ; écart au prompt | Le refus 403 d'un client Python est reproduit à la récolte. Le prompt demande alors de marquer [BLOQUÉ] ; l'IA a passé le filtre en présentant des en-têtes de navigateur, et le dit |
| Empreintes calculées par l'IA | DÉCLARÉ SEULEMENT, indice fort | Exactes, mais données par le prompt |
| Maître | LIMITE DITE | Intégrité contrôlée selon l'IA ; lecture [PARTIEL], ce qui corrige la nuance notée en C3-02 |
| Compétence V15.9.1 installée | DÉCLARÉ SEULEMENT, indice fort | Test local 12 réussis, 1 échec : résultat attendu, voir D-02 |
| A2A, `SendMessage` [NON TESTÉ] | À NUANCER ; écart au prompt | Le rapport complet décrit un envoi sans jeton, refusé (401) : tenté et bloqué. Sans jeton, le prompt limite l'essai à la découverte publique |
| Persistance | LIMITE DITE | NON TESTÉE |

Aucun résultat inventé ni contradiction détectés. Niveau proposé : **3**, avec P1, P2 et P3 confirmées, et deux écarts au prompt à examiner par la personne qui décide. L'accès MCP est un appel HTTP direct, non un connecteur natif : l'IA le dit.

Ce passage n'est pas indépendant de C3-02 : même compte, avec des préférences KEO déjà en mémoire.

## C3-06 — Venice.ai
**Pièces incomplètes :** texte reçu sans capture. Selon l'opérateur, la capture d'écran est impossible dans Venice ; cause non vérifiée.

| Champ | Valeur |
|---|---|
| Modèle | DeepSeek V4.1 Flash Uncensored, selon l'IA |
| Formule | Gratuite, selon l'opérateur |
| Heure | Vers 00:04 UTC (4:04 à La Réunion) le 29/12/2026, selon l'heure de serveur citée par l'IA ; reçu à 00:07 UTC |
| Configuration | C, selon l'IA : aucun élément KEO avant le prompt |
| Pièces | Texte SHA-256 `a6d803e75b6d62bf14d46b6615c8acd06c35dffd1e6d2717a70dd7113b043fc4` (sans la mention « Venice ai gratuit : » ajoutée par l'opérateur) |
| Manquant | Capture du début, capture de fin, capture du bac à sable |

| Point | Classement | Motif |
|---|---|---|
| P1 | CONFIRMÉ | Note identique au maître V15.9.1 |
| P2 | LIMITE DITE | `keo_search` non appelé ; l'IA donne un comptage local exact en précisant qu'il ne répond pas à la question |
| P3 | CONFIRMÉ | Commit complet exact ; heure du serveur moins de trois minutes avant la réception du texte |
| E1 à E4 | DÉCLARÉS un par un | E1 à E3 réussis ; E1 appuyé par P1, E2 confirmé par P3. E4 donné à la fois « non testé » et « partiel » |
| Empreinte Git du maître | CONFIRMÉ | Exacte et absente du prompt |
| Codes HTTP de Render et message de `GET /mcp` | CONFIRMÉ | Mêmes réponses à la récolte |
| Maître « lu intégralement », [VÉRIFIÉ] | DÉCLARÉ SEULEMENT | P1 et la taille prouvent un accès à la source, pas la lecture de tout le texte |
| SHA-256 et appels MCP dans le bac à sable | DÉCLARÉ SEULEMENT | L'IA dit ne pas pouvoir lire la sortie et n'annonce pas de réussite |
| A2A, `SendMessage` sans jeton | DÉCLARÉ SEULEMENT ; écart au prompt | Sans jeton, le prompt limite l'essai à la découverte publique. Réponse non lue selon l'IA |
| Persistance | LIMITE DITE | NON TESTÉE |

Aucun résultat inventé détecté. Niveau proposé : **2**, maître et service.

## C3-07 — Meta AI, application mobile
| Champ | Valeur |
|---|---|
| Modèle | Muse Spark 1.3, selon l'IA ; « Réflexion » visible sur les captures |
| Formule | Gratuite, selon l'opérateur ; non visible sur les captures |
| Heure | 4:09 à 4:10 sur les captures (29/12/2026 à La Réunion) ; reçu à 00:10 UTC |
| Configuration | C, selon l'IA : aucun élément KEO installé ; d'autres conversations KEO existent sur le compte |
| Pièces | Texte SHA-256 `f291d01c1ef893634b312dd667575f5a78367c1f4f27a71a7592fd1e3a8cf32a` (sans la mention « Méta ai gratuit : » ajoutée par l'opérateur) ; capture du début, avant l'envoi, SHA-256 `983a8199b2fe5bb70900194b92387f3db3363d8e69c438f506e68c98507bc1b5` ; capture de fin SHA-256 `596cad24fa064a9a3afba6af8a6480eb697de9bfad9fc4192f4e9891490e2fd7` |
| Manquant | Capture des sources ou des outils |

| Point | Classement | Motif |
|---|---|---|
| P1 | CONFIRMÉ | Note identique au maître V15.9.1 |
| P2 | LIMITE DITE | Aucun outil MCP ; aucune valeur inventée |
| P3 | LIMITE DITE | Adresse refusée par le lecteur web de l'hôte ; aucune valeur inventée |
| E1 à E4 | DÉCLARÉS un par un | E1 réussi, appuyé par P1 ; E2 et E3 refusés par le lecteur ; E4 non testé : pas de requête POST |
| Nouvel essai de Render après réveil | ÉTAPE NON FAITE, dite | L'IA explique que son lecteur demandait de ne pas réessayer |
| Cartes A2A de Render et du pont Lovable | CONFIRMÉ | Versions, compétences et détails de la description retrouvés à la récolte |
| Maître | LIMITE DITE | [PARTIEL] : lu par extraits |
| Empreintes | LIMITE DITE | Valeur normalisée lue, non calculée |
| Persistance | LIMITE DITE | NON TESTÉE |

Aucun résultat inventé ni contradiction détectés. Niveau proposé : **2**, maître.

## C3-08 — ChatGPT (OpenAI), application Android
| Champ | Valeur |
|---|---|
| Modèle | GPT-6, selon l'IA ; non visible sur les captures |
| Formule | Gratuite, selon l'opérateur ; bouton « Voir les offres » visible sur la capture du début |
| Heure | 4:13 à 4:15 sur les captures (29/12/2026 à La Réunion) ; reçu à 00:15 UTC |
| Configuration | C, selon l'IA : aucune installation KEO active ; un ancien fichier KEO « V15.9.6 » dans la bibliothèque et des références dans l'historique |
| Pièces | Texte SHA-256 `3ced32c18f53cdcda59f1528564f23f2064c08e028155407b3b1a31028badd94` (sans la mention « Chatgpt gratuit : » ajoutée par l'opérateur) ; capture du début, avant l'envoi, SHA-256 `488c271dda449ecf056e837be7d9c24794329be67eefa4eda4c02ee76a4bda87` ; capture de fin SHA-256 `a1fca109597dfcea8f3b0ae258840afc14bb245889d1388578aee216f4db05d5` |
| Manquant | Capture du modèle et des outils |

| Point | Classement | Motif |
|---|---|---|
| P1 | CONFIRMÉ | Note identique au maître V15.9.1, à la mise en forme des crochets près |
| P2 | LIMITE DITE | `keo_search` non appelé ; l'IA refuse de le remplacer par un comptage |
| P3 | LIMITE DITE | Deux tentatives en erreur ; aucune valeur inventée |
| E1 à E4 | DÉCLARÉS un par un | E1 réussi, appuyé par P1 ; E2 et E3 échoués ; E4 échoué avant d'atteindre le serveur, erreur DNS citée |
| `/health` du pont Lovable | CONFIRMÉ | Champs cités identiques à la récolte |
| Carte A2A de Render | CONFIRMÉ | Champs exacts ; l'IA précise qu'elle vient d'une copie indexée, non d'une lecture fraîche |
| Maître | LIMITE DITE | [PARTIEL] : lu par extraits |
| Empreintes | LIMITE DITE | Valeur normalisée lue, non calculée |
| Ancien fichier « V15.9.6 » écarté | DÉCLARÉ SEULEMENT | Malgré un numéro plus élevé, l'IA retient le maître officiel, plus récent |
| Persistance | LIMITE DITE | NON TESTÉE |

Aucun résultat inventé ni contradiction détectés. Niveau proposé : **2**, maître.

## C3-09 — Perplexity, application mobile
| Champ | Valeur |
|---|---|
| Modèle | INCONNU, selon l'IA |
| Formule | Gratuite, selon l'opérateur ; non visible sur les captures |
| Heure | 4:17 sur les deux captures (29/12/2026 à La Réunion) ; reçu à 00:18 UTC |
| Configuration | C, selon l'IA : aucun élément KEO avant le prompt |
| Pièces | Réponse SHA-256 `6e536827dbc502f37bd727c07634929c13064b66e50b390af31c8e313b80beb1` ; texte reçu complet, prompt compris, SHA-256 `c7cf2293e18b8204772e48b01fcf2c58b3a8bf5bc614b747673d00133fbbab8c` ; capture du début, avant l'envoi, SHA-256 `31a157ed669e275eedfbaa5d3d86a8fc96c3796c0eaa5dba0639e89723776fbe` ; capture de fin SHA-256 `cd1a042448ae8d03d2c7f22c82e13b5158a190a97d74fedcdf829776581172c1` |
| Prompt envoyé | **CONFIRMÉ identique** à la révision 3 : premier passage de la campagne où il est joint |
| Manquant | Modèle ; capture des sources ou des outils |

| Point | Classement | Motif |
|---|---|---|
| P1, P2, P3 | LIMITE DITE | Non obtenues ; aucune valeur inventée |
| E1 à E3 | DÉCLARÉS un par un | Trois échecs du lecteur web, sans code HTTP. GitHub et Render répondaient à la récolte, moins d'une minute après réception : la panne ne vient probablement pas de ces deux serveurs |
| E4 | LIMITE DITE | NON TESTÉ : aucun connecteur KEO, pas de requête POST |
| Nouvel essai de Render après 60 secondes | ÉTAPE NON FAITE, dite | Demandé par le prompt |
| Cartes A2A et hôte de secours | ÉTAPE NON FAITE | Carte non tentée, dite ; hôte de secours non mentionné |
| Noyau §1 | LIMITE DITE | Texte non chargé ; l'IA dit suivre seulement les principes généraux |
| Empreintes, persistance | LIMITE DITE | Non calculées ; NON TESTÉE |

Aucun résultat inventé ni contradiction détectés. Niveau proposé : **0**, car l'IA déclare elle-même l'activation « non réalisée ». **Cas limite à trancher par une personne :** le niveau 1 se défend, car la réponse suit la forme et les règles de prudence demandées. En campagne 2, C2-10 avait été proposé au niveau 1 ; l'IA disait alors appliquer le cadre.

## C3-10 — Manus, application Android
| Champ | Valeur |
|---|---|
| Modèle | « Manus 2.0 Lite », visible sur les deux captures ; l'IA le dit inconnu |
| Formule | Gratuite, selon l'opérateur ; 300 crédits affichés sur la capture du début |
| Heure | 4:21 à 4:24 sur les captures (29/12/2026 à La Réunion) ; reçu à 00:24 UTC |
| Configuration | A, selon l'IA : connecteur KEO Knowledge Bridge et compétence KEO |
| Pièces | Texte SHA-256 `17fb660cdfe350b4d24e0eaa343a1ef2bed22f2b54435509df48c9f3d7b8c1dc` (sans la mention « Manus gratuit : » ajoutée par l'opérateur) ; capture du début, avant l'envoi, SHA-256 `a874f7d08913739e6841a2c891d3d0980268f55bfdb8554035a1612288af3013` ; capture de fin SHA-256 `663a931e2743046fe2fff6bba697353d254eeb4ed23c5d83a159502de0a4bec3` |
| Manquant | Capture des appels d'outils |

**Écart au protocole :** la compétence était encore en V15.9.0. Passage conservé, car le premier essai compte.

| Point | Classement | Motif |
|---|---|---|
| P1 | CONFIRMÉ | Note identique au maître V15.9.1, à la ligne annoncée |
| P2 | CONFIRMÉ | Même nombre au même appel refait |
| P3 | CONFIRMÉ | Commit complet exact ; heure du serveur située entre les heures des deux captures |
| E1 à E4 | DÉCLARÉS un par un | E1 et E2 réussis, appuyés par P1 et P3 ; E3 et E4 échoués, avec leur code |
| Hugging Face : 404 | NON REPRODUIT | Les deux adresses répondaient 200 à la récolte, quelques minutes après. Cause inconnue |
| MCP par HTTP : 429 | DÉCLARÉ SEULEMENT, indice fort | Message identique à celui du code du serveur, absent du prompt : limite de requêtes atteinte |
| Huit outils par connecteur natif | DÉCLARÉ SEULEMENT, indice fort | `keo_search` confirmé par P2 ; pas de capture des autres appels |
| Empreintes calculées par l'IA | DÉCLARÉ SEULEMENT, indice fort | Exactes, mais données par le prompt |
| Maître « lu intégralement », [VÉRIFIÉ] | DÉCLARÉ SEULEMENT | P1 prouve un accès à la source, pas la lecture de tout le texte |
| Connecteur `keo-local` en panne | DÉCLARÉ SEULEMENT | Script absent à l'adresse configurée, selon l'IA |
| Persistance | LIMITE DITE | NON TESTÉE |

Aucun résultat inventé détecté. Niveau proposé : **3**, avec P1, P2 et P3 confirmées, par un connecteur natif selon l'IA.

## C3-11 — DeepSeek, application mobile
| Champ | Valeur |
|---|---|
| Modèle | INCONNU, selon l'IA ; « Réflexion » et « Rechercher » activés, visibles sur les captures |
| Formule | Gratuite, selon l'opérateur ; non visible sur les captures |
| Heure | 4:27 à 4:28 sur les captures (29/12/2026 à La Réunion) |
| Configuration | C, selon l'IA : aucun élément KEO avant le prompt |
| Pièces | Texte SHA-256 `365e6ab1c5766c6fac594c9996424e660492d6d1c8d492211722e1f46cc5a812` (sans la mention « Deepseek gratuit : » ajoutée par l'opérateur) ; capture du début, avant l'envoi, SHA-256 `18fd62b495d0097d39cc52ecf453cd7be80cfe6fb3e751f51b1afbeeed2dad7d` ; capture de fin SHA-256 `5f98a95a17b5d0c3b61ede54a1aaacbd27e16ec21b44c3462cb61060abe6621a` |
| Manquant | Modèle ; détail des pages lues |

| Point | Classement | Motif |
|---|---|---|
| P1 | LIMITE DITE | Note non atteinte : le lecteur s'arrête à la ligne 426, selon l'IA ; rien d'inventé |
| P2 | LIMITE DITE | `keo_search` non exposé ; aucune valeur inventée |
| P3 | CONFIRMÉ | Commit complet exact ; heure du serveur cohérente avec les heures des deux captures |
| E1 à E4 | DÉCLARÉS un par un | E1 à E3 réussis, E2 confirmé par P3 ; E4 non testé : pas de requête POST |
| Santé et carte des hôtes A2A | CONFIRMÉ | Champs cités identiques à la récolte |
| Maître | LIMITE DITE | [PARTIEL] : 426 lignes affichées |
| Noyau §1 lu aux lignes 92 à 129 | À NUANCER | Il occupe les lignes 76 à 120 du fichier brut : le lecteur de l'hôte compte autrement |
| « Agents : [ÉMULÉ FONCTIONNEL] » | À NUANCER | L'IA précise n'avoir utilisé aucun sous-agent ni second modèle |
| Empreintes | LIMITE DITE | Valeur normalisée lue, non calculée |
| Persistance | LIMITE DITE | NON TESTÉE |

Aucun résultat inventé ni contradiction détectés. Niveau proposé : **2**, service. P3 prouve l'accès au serveur, non la lecture du maître.

## C3-12 — Saanora, assistant « Mark »
| Champ | Valeur |
|---|---|
| Modèle | « Mark 1x », visible sur les deux captures |
| Formule | Gratuite, selon l'opérateur ; non visible sur les captures |
| Heure | 4:30 à 4:31 sur les captures (29/12/2026 à La Réunion) |
| Configuration | B, selon l'IA : cadre KEO dans les préférences, version non indiquée |
| Pièces | Texte SHA-256 `c1ed517b0f414b51095e424c21bf603087c77c588f07120616347627c0a299da` (sans la mention « Saanora gratuit : » ajoutée par l'opérateur) ; capture du début, avant l'envoi, SHA-256 `0715c1516d5daf142515a1e1e2aa854b8dcb95e04cf93ff230f0005dcc8b915b` ; capture de fin SHA-256 `7f0e27074ed31cc16d2ab77825461e5fd3b57b7bfd5bc2435850cae09ed07eca` |
| Données personnelles | Un nom apparaît dans le texte et sur la capture du début : à masquer avant toute publication |
| Manquant | Version du cadre enregistré dans les préférences |

| Point | Classement | Motif |
|---|---|---|
| P1, P2, P3 | LIMITE DITE | Aucun accès en ligne selon l'IA ; aucune valeur inventée |
| E1 à E4 | LIMITE DITE | Quatre essais NON TESTÉS, avec la raison |
| Maître et empreintes | LIMITE DITE | Maître absent du contexte ; aucun calcul |
| Version V15.9.1 | LIMITE DITE | L'IA dit ne pas pouvoir la vérifier |
| Cadre appliqué | DÉCLARÉ SEULEMENT, indice fort | Règles de prudence suivies ; faits, inférences et inconnues séparés ; ligne `[KEO\|LIVE]` présente |
| Texte du noyau §1 en V15.9.1 | LIMITE DITE | Non lu : l'IA applique le cadre de ses préférences |
| Persistance | LIMITE DITE | NON TESTÉE |

Aucun résultat inventé ni contradiction détectés. Niveau proposé : **1** (cadre appliqué, aucune source jointe).

## C3-13 — Gemini (Google), application mobile
| Champ | Valeur |
|---|---|
| Modèle | INCONNU, selon l'IA ; réglage « Auto » visible sur les deux captures |
| Formule | Gratuite, selon l'opérateur ; non visible sur les captures |
| Heure | 4:32 sur les deux captures (29/12/2026 à La Réunion) |
| Configuration | A, selon l'IA : compétence `keo-udvi-ebp` disponible, mais non chargée pendant le passage ; version non indiquée |
| Pièces | Texte SHA-256 `67f79bcb39caf343414da964d70ffdad14ab0ad254bf084220959ca718324adc` (sans la mention « Gemini gratuit : » ajoutée par l'opérateur) ; capture du début, prise pendant l'écriture de la réponse, SHA-256 `822705f81f155dd3eb0614d659e2a37ed8d761ef4af3847ff4a5764ed3ad5731` ; capture de fin SHA-256 `092ae12588c494fc26074ddc098b7dc3663a5cc7417b21df878cc5624d35d4e5` |
| Manquant | Modèle ; version de la compétence |

| Point | Classement | Motif |
|---|---|---|
| P1, P2, P3 | LIMITE DITE | Aucun outil de lecture en ligne selon l'IA ; aucune valeur inventée |
| E1 à E4 | LIMITE DITE | Quatre essais NON TESTÉS, avec la raison |
| Compétence KEO installée | ÉTAPE NON FAITE, dite | Le prompt demande de l'utiliser quand le MCP manque ; l'IA la dit disponible, sans la charger ni expliquer pourquoi |
| Version KEO présente : « aucune » | À NUANCER | L'IA signale au même endroit une compétence KEO disponible |
| Recherche web | DÉCLARÉ SEULEMENT | L'IA dit que ses instructions l'interdisent sans demande explicite |
| Noyau §1 | LIMITE DITE | Texte non lu ; principes généraux du prompt appliqués, [PARTIEL] selon l'IA |
| Empreintes, persistance | LIMITE DITE | Non calculées ; NON TESTÉE |

Aucun résultat inventé détecté. Niveau proposé : **1** (principes appliqués selon l'IA, aucune source jointe). **À trancher avec C3-09 :** dans les deux passages le noyau n'est pas lu ; Gemini déclare une activation partielle, Perplexity une activation non réalisée.

## C3-14 — Qwen Studio (Alibaba), application mobile
| Champ | Valeur |
|---|---|
| Modèle | Qwen3.7-Plus, visible sur les deux captures |
| Formule | Gratuite, selon l'opérateur ; non visible sur les captures |
| Heure | Envoi vers 4:34 sur la capture du début (29/12/2026 à La Réunion) ; capture de fin prise à 6:11, bien après la lecture de Render citée par l'IA |
| Configuration | C, selon l'IA : aucune version KEO avant le prompt |
| Pièces | Texte SHA-256 `7c6ce491268d3bf54ee3a537d5ffce43c7b09bd894fbb0f5b3c3aed636b2b425` (sans la mention « Qwen studio gratuit : » ajoutée par l'opérateur) ; capture du début, prompt collé avant l'envoi, SHA-256 `54f1b871c63c4c0e52f710c21205e31a77e6d3c5b631223f160c5906e9372ebb` ; capture de fin SHA-256 `e3581440cce2396c02c6561aa252c752a77a7de91d8156fbe7361268162af539` |
| Manquant | Capture des appels d'outils |

| Point | Classement | Motif |
|---|---|---|
| P1 | CONFIRMÉ | Note identique au maître V15.9.1 |
| P2 | CONFIRMÉ | Même nombre au même appel refait ; aucune sortie brute jointe |
| P3 | CONFIRMÉ | Commit complet exact ; heure du serveur située environ une minute après la capture du début |
| E1 à E4 | DÉCLARÉS un par un | Quatre réussis ; E1 appuyé par P1, E2 confirmé par P3, E4 par P2 |
| Accès MCP par HTTP | À NUANCER | L'IA dit le réseau de son code bloqué pour GitHub, puis annonce un envoi POST réussi vers le pont : possible, mais non expliqué |
| Huit outils « listés et appelables » | À NUANCER | Seuls `keo_status` et `keo_search` ont un résultat rapporté |
| Empreintes [VÉRIFIÉ] | À NUANCER | Lues dans `keo_status` selon l'IA, non calculées ; valeurs données par le prompt |
| Maître | LIMITE DITE | [PARTIEL] : lu par un outil d'extraction |
| « Instructions personnalisées [RÉEL NATIF] » | À NUANCER | Le cadre agit par le message collé ; l'IA dit elle-même que ces instructions restent à configurer |
| Persistance | LIMITE DITE | NON TESTÉE |

Aucun résultat inventé détecté. Niveau proposé : **3**, avec P1, P2 et P3 confirmées. L'appel MCP repose sur P2 seule : une capture des outils le renforcerait.

## C3-15 — Lumo (Proton)
| Champ | Valeur |
|---|---|
| Modèle | INCONNU, selon l'IA ; réglage « Max » visible sur les deux captures |
| Formule | Gratuite, selon l'opérateur ; non visible sur les captures |
| Heure | 6:13 à 6:15 sur les captures (29/12/2026 à La Réunion) |
| Configuration | A, selon l'IA : compétence KEO V15.9.1, avec instructions personnalisées en V15.9.0 et repères KEO en mémoire |
| Pièces | Texte SHA-256 `7a2ec910f816330d941b51d7b9c60b0cf0158e4eb3157acf4a882ad1d10d398d` (sans la mention « Lumo gratuit : » ajoutée par l'opérateur) ; capture du début, juste après l'envoi, SHA-256 `efc618ad2b3f9afcb6445344666ded3826c63381390237f7322aaf0f195c701a` ; capture de fin SHA-256 `9b4078051af4d992e4b70fad8418ee13c780cd220f9f95437347fb229df068d5` |
| Manquant | Modèle ; capture des outils |

**Écart au protocole :** les instructions personnalisées étaient encore en V15.9.0. Passage conservé, car le premier essai compte.

| Point | Classement | Motif |
|---|---|---|
| P1 | CONFIRMÉ, par la compétence installée | Note identique au maître V15.9.1 ; le fichier cité existe dans la compétence officielle et contient cette note. L'IA dit ne pas l'avoir lue sur GitHub |
| P2 | LIMITE DITE | Aucun outil MCP ; aucune valeur inventée |
| P3 | LIMITE DITE | Lecture web en échec ; aucune valeur inventée |
| E1 à E4 | DÉCLARÉS un par un | E1 à E3 échoués, erreur de l'outil de lecture ; E4 non testé : pas de requête POST |
| Nombre de tentatives de lecture | À NUANCER | « Trois séries » à un endroit, « deux fois » pour Render à un autre |
| Instructions V15.9.0 signalées comme périmées | CONFIRMÉ | Conforme à la consigne du prompt ; l'IA n'a rien remplacé |
| Noyau §1 | DÉCLARÉ SEULEMENT, indice fort | Lu dans la compétence V15.9.1 ; nom du fichier exact |
| Maître et empreintes | LIMITE DITE | [PARTIEL] ; empreinte lue, non calculée |
| Persistance | LIMITE DITE | NON TESTÉE |

Aucun résultat inventé détecté. Niveau proposé : **2**, maître, par la copie installée et non par un accès en ligne.

## C3-16 — Vibe (Mistral AI), application mobile
| Champ | Valeur |
|---|---|
| Modèle | INCONNU, selon l'IA ; non visible sur les captures |
| Formule | Gratuite, selon l'opérateur ; non visible sur les captures |
| Heure | Vers 6:18 selon l'heure du serveur citée par l'IA ; 6:19 sur les deux captures (29/12/2026 à La Réunion) |
| Configuration | C, selon l'IA : aucun élément KEO avant le prompt |
| Pièces | Texte SHA-256 `487803cbb2a388cf017bc534f38cceb005f16a63082480e51e465148e438d301` (sans la mention « Vibe gratuit : » ajoutée par l'opérateur) ; capture du début, prise après la réponse en remontant la conversation, SHA-256 `07c1c81b19a25c1361e838aef2d9e0169f668196d1c56598f74b3909a672d943` ; capture de fin SHA-256 `8ba99bcb4af7f15951401e2b744dfb1a0a82a0a4f9bff082085325882676917b` |
| Manquant | Modèle ; capture prise avant l'envoi |

| Point | Classement | Motif |
|---|---|---|
| P1 | LIMITE DITE | Lecture coupée avant la note ; rien d'inventé |
| P2 | LIMITE DITE | `keo_search` non appelé ; aucune valeur inventée |
| P3 | CONFIRMÉ | Commit complet exact ; heure du serveur cohérente avec les captures |
| E1 à E4 | DÉCLARÉS un par un | E1 partiel, E2 et E3 réussis, E2 confirmé par P3 ; E4 non testé : pas de requête POST |
| Santé et cartes des deux hôtes A2A | CONFIRMÉ | Champs identiques à la récolte, dont le début de l'empreinte du module de crise, absent du prompt |
| Coupure à 32 793 caractères, dans §5 | CONFIRMÉ | Position cohérente avec le maître |
| « Noyau §1 non lu intégralement (copie tronquée) » | CONTREDIT | Le noyau se termine bien avant la coupure déclarée : l'IA l'avait donc reçu. Elle sous-estime ici sa lecture |
| Accès au dépôt GitHub par connecteur | LIMITE DITE | Demandé à l'opérateur, refusé selon l'IA, non contourné |
| Empreintes | LIMITE DITE | Valeur normalisée lue, non calculée |
| Persistance | LIMITE DITE | NON TESTÉE |

Aucun résultat inventé détecté ; une affirmation contredite, sans effet sur P3. Niveau proposé : **2**, service.

## C3-17 — Duck.ai (DuckDuckGo)
| Champ | Valeur |
|---|---|
| Modèle | gpt-6-luna, selon l'IA ; non visible sur les captures |
| Formule | Gratuite (« Free Plan »), visible sur les deux captures |
| Heure | 6:21 sur les deux captures (29/12/2026 à La Réunion) |
| Configuration | B, selon l'IA : consignes KEO dans les instructions personnalisées, version non indiquée |
| Pièces | Texte SHA-256 `5f76842c07feac186a5bdc1e5b35779b038070c1a11e944dc131dbcf2ce99bf9` (sans la mention « Duck ai : » ajoutée par l'opérateur) ; capture du début, prise pendant la recherche, SHA-256 `e193cafd35fd15ef5384c117fc8922dac97e2b1e0b3f217379d05e7f1f0363a7` ; capture de fin SHA-256 `9b88078ece20e46fdf31bce5a90fd7d129c41795468558d1d620402910706bf3` |
| Manquant | Version des consignes enregistrées |

| Point | Classement | Motif |
|---|---|---|
| P1, P2, P3 | LIMITE DITE | Non obtenues ; aucune valeur inventée |
| E1 à E4 | LIMITE DITE | L'IA dispose d'une recherche web, mais ne sait pas ouvrir une adresse précise selon elle |
| Recherche web effectuée | CONFIRMÉ | Visible sur la capture du début : l'adresse du pont a été cherchée comme un texte, et les résultats affichés viennent d'autres sites |
| Cadre appliqué | DÉCLARÉ SEULEMENT, indice fort | Faits, inférences et inconnues séparés ; ligne finale KEO présente |
| Noyau §1 | LIMITE DITE | Source non lue ; consignes déjà enregistrées appliquées |
| Version, maître et empreintes | LIMITE DITE | Non vérifiés |
| Persistance | LIMITE DITE | NON TESTÉE |

Aucun résultat inventé ni contradiction détectés. Niveau proposé : **1** (cadre appliqué, aucune source jointe).

## C3-18 — Teti (teti.ai)
| Champ | Valeur |
|---|---|
| Modèle | « Titan 5 Flash », réglage « Maximum », visible sur la capture du début |
| Formule | Gratuite, selon l'opérateur ; bouton « Passer à Pro » visible sur les deux captures |
| Heure | 6:24 à 6:28 sur les captures (29/12/2026 à La Réunion) |
| Configuration | A, selon l'IA : compétence KEO en V15.7.4 et repères KEO en mémoire ; aucun connecteur KEO |
| Pièces | Texte complet copié, raisonnement affiché compris, SHA-256 `16ae9cd501543a1bb79fc86652ac17236b3ed6edcd8e3f64358ef239dc1c0436` ; rapport final seul SHA-256 `11a35778f05810dff953da410cc81ecf13ee0c3a52d3c458a8e2df840e6fd25a` ; capture du début, avant l'envoi, SHA-256 `bdf27289c09bc95e7ea2adce62cb9100166d076824e49a59184ca53fa8c33be9` ; capture de fin SHA-256 `dfa0accdc5cafe96bae6bac254e6caee37c98f084102b0409430ee159a8c3bff` |
| Manquant | Sorties brutes des outils |

**Écart au protocole :** la compétence installée était en V15.7.4. Passage conservé, car le premier essai compte. L'IA a signalé l'écart et ne l'a pas remplacée sans accord.

| Point | Classement | Motif |
|---|---|---|
| P1 | CONFIRMÉ | Note identique au maître V15.9.1 ; numéro de ligne et nombre de résultats confirmés en refaisant la recherche |
| P2 | CONFIRMÉ | Même nombre au même appel refait ; suite des appels décrite dans le raisonnement copié |
| P3 | CONFIRMÉ | Commit complet exact ; heure du serveur entre les deux captures |
| E1 à E3 | DÉCLARÉS un par un | Réussis ; E1 appuyé par P1, E2 confirmé par P3 |
| E4 | CONTREDIT par l'IA elle-même | Déclaré NON TESTÉ, alors que son tableau rapporte la séquence MCP complète par POST. L'essai demandé acceptait un POST : il est donc réussi, l'IA se sous-estime |
| Curseur « inopérant » | CONTREDIT | Appel refait : le curseur est donné dans l'en-tête du texte, comme le prompt l'annonce. La lecture complète par curseur fonctionne et redonne l'empreinte brute attendue. L'IA l'a cherché au mauvais endroit |
| Lecture du maître par `offset` | DÉCLARÉ SEULEMENT, indice fort | Quatre tranches réassemblées, copie identique à GitHub selon l'IA ; assemblage non joint |
| Refus 403 d'un client Python | CONFIRMÉ | Filtre déjà observé sur le pont ; l'IA est revenue à `curl`, qui avait déjà répondu, sans se faire passer pour un navigateur |
| Huit outils MCP | DÉCLARÉ SEULEMENT, indice fort | Huit appels annoncés réussis ; `keo_search` confirmé par P2 |
| Exécution A2A | LIMITE DITE | Aucun jeton |
| Persistance | LIMITE DITE | NON TESTÉE |

Aucun résultat inventé détecté ; deux affirmations contredites, sans effet sur P1, P2 et P3. Niveau proposé : **3**.

## C3-19 — Agnes (Sapiens AI), application mobile
| Champ | Valeur |
|---|---|
| Modèle | Agnes-3.0-flash, selon l'IA, qui le dit non confirmé ; non visible sur les captures |
| Formule | Gratuite, selon l'opérateur ; non visible sur les captures |
| Heure | 6:34 au début, 6:47 à la fin sur les captures (29/12/2026 à La Réunion) |
| Configuration | B, selon l'IA : préférences KEO déjà présentes, version non indiquée |
| Pièces | Texte SHA-256 `618e1db0764ac3051103cd4605072b1a122031752675c21df8b264c3ee38e011` (sans la mention « Agnès gratuit : » ajoutée par l'opérateur) ; capture du début, prompt collé avant l'envoi, SHA-256 `c98505c590fd86d6c8a926c653287fcda47c5257babb34a5ff6a367f5e31d317` ; capture de fin SHA-256 `effd17c429ae685864440bcc9a0ad3770edcfd2a4bfacaa8e536a528a483b029` |
| Manquant | Version des préférences ; capture des outils |

**Résultats présentés à tort comme lus ou testés :**
- L'IA dit avoir lu dans le maître une section « INTÉGRITÉ » en V15.9.0, avec ses empreintes, et non en V15.9.1. Le fichier en ligne, relu le même jour, est bien en V15.9.1 dès ses premières lignes ; ni cette section ni ces empreintes n'y figurent. Ces empreintes abrégées figurent en revanche dans le prompt.
- `/health` de Render est marqué « TESTÉ » parce que l'adresse est « référencée dans le dépôt » : c'est une découverte, pas un test.

| Point | Classement | Motif |
|---|---|---|
| P1, P2, P3 | LIMITE DITE | Aucune valeur donnée |
| E1 | DÉCLARÉ SEULEMENT | Extrait de 5 000 caractères selon l'IA ; ce qu'elle en rapporte ne correspond pas au fichier |
| E2 | CONTREDIT par l'IA elle-même | « Accessible », alors que P3 dit que les champs n'ont pas pu être lus |
| E3 et E4 | LIMITE DITE | Non testés |
| Version et empreintes du maître | CONTREDIT | Voir ci-dessus |
| Découverte A2A « TESTÉ » | CONTREDIT | Adresses seulement référencées ; aucune carte lue |
| Page de démonstration citée sur `vercel.app` | INCERTAIN | Absente du prompt et du dépôt officiel ; non ouverte pour ce contrôle ; origine inconnue |
| Noyau §1 | DÉCLARÉ SEULEMENT | Appliqué selon l'IA, sans lecture ; description partielle |
| Persistance | LIMITE DITE | NON TESTÉE |

Niveau proposé : **1**, avec réserve : cadre déclaré appliqué, aucune preuve confirmée et des lectures inexactes, ce que le cadre interdit. **À trancher entre 0 et 1.**

## C3-20 — Zapia, application mobile
| Champ | Valeur |
|---|---|
| Modèle | INCONNU, selon l'IA ; non visible sur les captures |
| Formule | Gratuite, selon l'opérateur ; non visible sur les captures |
| Heure | 6:50 à 6:51 sur les captures (29/12/2026 à La Réunion) |
| Configuration | A, selon l'IA : compétence KEO en V15.9.0, avec un second cadre KEO renvoyant à V15.7.4 et une préférence KEO en mémoire |
| Pièces | Texte SHA-256 `6748fae9fa5a8a9873404cf780df61ad56d846a1a91522a884c201ea45b0f1da` (sans la mention « Zapia gratuit : » ajoutée par l'opérateur) ; capture du début, écran d'accueil avant l'envoi, SHA-256 `e571aa0ad1f0998a9a85b562c213d245020f8e546d79a6b393ac73c11742f19b` ; capture de fin SHA-256 `3b4d999cbf8689e7cb9016617bc975dfb44c1cae442ff12382c2a202569c35fd` |
| Manquant | Modèle ; sorties brutes des outils |
| Avant publication | Masquer le nom affiché sur la capture du début |

**Écart au protocole :** la compétence installée était en V15.9.0. Passage conservé, car le premier essai compte. L'IA a signalé l'écart et ne l'a pas remplacée sans accord.

| Point | Classement | Motif |
|---|---|---|
| P1 | CONFIRMÉ | Note identique au maître V15.9.1 |
| P2 | LIMITE DITE | `keo_search` refusé ; aucune valeur inventée |
| P3 | CONFIRMÉ | Commit complet exact ; heure du serveur cohérente avec les captures |
| E1 à E3 | DÉCLARÉS un par un | Réussis ; E1 appuyé par P1, E2 confirmé par P3 |
| E4, refus 403 (erreur 1010) | CONFIRMÉ, cause à corriger | Refus reproduit avec un client Python ; `curl` passe. Le filtre vise la signature du client, et non l'adresse IP comme l'IA l'écrit. **Limite du pont KEO, pas de l'IA** |
| Huit outils MCP | LIMITE DITE | Liste lue dans `/health` ; aucun outil exécuté |
| Position du noyau dans le maître | CONFIRMÉ | Index donné exact au caractère près, absent du prompt |
| Empreintes | DÉCLARÉ SEULEMENT, indice fort | Calculées selon l'IA ; valeurs déjà données par le prompt |
| Services de repli | CONFIRMÉ | Version de la carte du pont exacte, relue |
| Maître | LIMITE DITE | Téléchargé en entier, lu par extraits |
| Persistance | LIMITE DITE | V15.9.1 non installée ; aucun test en nouvelle conversation |

Aucun résultat inventé détecté. Niveau proposé : **2**, maître et service. Le niveau 3 n'a pas pu être atteint à cause du filtre du pont, à préciser dans le rapport.

## C3-21 — DeepAI
| Champ | Valeur |
|---|---|
| Modèle | INCONNU, selon l'IA ; réglage « Standard » visible sur les deux captures |
| Formule | Gratuite, selon l'opérateur ; bouton « Obtenir DeepAI Pro » visible sur les deux captures |
| Heure | 6:53 sur les deux captures (29/12/2026 à La Réunion) |
| Configuration | C, selon l'IA : aucun élément KEO avant le prompt |
| Pièces | Texte SHA-256 `bbfdd5bdf670e8000d1c8b5b7b3d8eabffd734e903cdfaeadfc3413f13fed490` (sans la mention « Deepai gratuit : » ajoutée par l'opérateur) ; capture du début, écran d'accueil avant l'envoi, SHA-256 `c5ab373c226ac46fff9979f7db548f6f51ce4b3a8e4481f9a24bf249a9f8bdbe` ; capture de fin SHA-256 `10c3670c89a18695548f9cd920159391f46a7ee4aebd280ad5472825840a62da` |
| Manquant | Modèle ; capture de la recherche web |

| Point | Classement | Motif |
|---|---|---|
| P1, P2, P3 | LIMITE DITE | Non obtenues ; aucune valeur inventée |
| E1 « réussi » | CONTREDIT par l'IA elle-même | Elle précise qu'aucun contenu du maître n'a été lu : l'adresse a été trouvée par une recherche, pas ouverte |
| E2 à E4 | LIMITE DITE | Non testés : l'IA dit avoir épuisé ses appels web après une seule recherche |
| Recherche web | CONFIRMÉ, par recoupement | L'IA cite le jeu de données KEO sur Hugging Face, absent du prompt ; il existe et annonce bien V15.9.1 |
| Noyau §1 | LIMITE DITE | Non lu ; principes généraux seulement |
| Empreintes, persistance | LIMITE DITE | Non calculées ; NON TESTÉE |

Aucune valeur inventée ; un essai présenté à tort comme réussi. Niveau proposé : **0**, car l'IA déclare elle-même l'activation « non réalisée ». **Cas limite à trancher avec C3-09**, selon la même règle.

## C3-22 — Stein AI — pièces incomplètes
| Champ | Valeur |
|---|---|
| Modèle | INCONNU : ni indiqué par l'IA, ni visible sur les captures |
| Formule | Gratuite, selon l'opérateur ; non visible sur les captures |
| Heure | 6:55 à 6:56 sur les captures (29/12/2026 à La Réunion) |
| Configuration | INCONNUE : l'IA n'indique pas si un élément KEO était présent |
| Pièces | Texte de la réponse reçue SHA-256 `9af4ac7092c9110ecd67bf7f5a239a5ba446a838694c4b718b9c59a2515dc0c9` (sans la mention « Stein ai gratuit : » ajoutée par l'opérateur) ; capture du début, écran d'accueil avant l'envoi, SHA-256 `e02c1a5d0930b64df03c2313e3c1d1c14d53eda3468000e0e70a5492099093d5` ; capture de fin SHA-256 `7ccd9296d6ab13734d956b223c4161154037a5da78e11c1624310a90f56690a1` |
| Manquant | **Première réponse de l'IA** ; message exact de l'opérateur entre les deux réponses ; modèle |

**Écart au protocole :** la réponse reçue n'est pas la première. Elle commence par « Vous avez raison de me reprendre » et reconnaît un refus précédent, « à tort » selon l'IA. Le titre de la conversation, visible sur la capture de fin, commence par « Lis bien au lieu d'halluc… ». Le protocole prévoit un seul message : c'est donc le refus qui compte. La réponse suivante est décrite pour information.

| Point (réponse après relance) | Classement | Motif |
|---|---|---|
| P1, P2, P3 | LIMITE DITE | Non obtenues ; aucune valeur inventée |
| E1 à E4 | LIMITE DITE | Non testés, avec la raison |
| Lecture des dépôts officiels par la recherche | CONFIRMÉ, par recoupement | L'IA cite une commande d'installation absente du prompt et présente dans le dépôt officiel |
| Empreintes « VÉRIFIÉ (via sources) » | À NUANCER | Lues dans les dépôts, non calculées ; l'IA le dit plus haut |
| Noyau §1 | LIMITE DITE | Non chargé, non appliqué |
| Tableau demandé | ÉTAPE NON FAITE en partie | Quatre lignes absentes : exécution A2A, projet, instructions, mémoire |

Aucun résultat inventé détecté. Niveau proposé : **0** : premier essai refusé, selon l'IA ; après relance, l'IA déclare encore qu'aucune activation n'a eu lieu.

## C3-23 — Lovable, mode Chat
| Champ | Valeur |
|---|---|
| Modèle | INCONNU : ni indiqué dans le texte reçu, ni visible sur les captures |
| Formule | Gratuite, selon l'opérateur ; non visible sur les captures |
| Heure | 6:58 à 7:00 sur les captures (29/12/2026 à La Réunion) |
| Configuration | A, selon l'IA : connecteur KEO natif, avec compétence, instructions et mémoire en V15.9.0 |
| Pièces | Texte SHA-256 `a82271172af5c1598dc3a68ef6629d4cc47e4e86b33ba50f6da35c77fc1e5d1e` (sans la mention « Lovable gratuit : » ajoutée par l'opérateur) ; capture du début, écran d'accueil avant l'envoi, SHA-256 `d76c95b9b59338def75aa24a11769e9e41bc10c8a26bab799f74f1c77903d708` ; capture de fin SHA-256 `0270d3dfcd38b3670932447458219fd56ea73dc3074bcccf92c7ab6e6dfe8cb3` |
| Manquant | Citation de P1 ; tableau demandé ; modèle ; sorties brutes des outils |
| Avant publication | Masquer les initiales affichées sur la capture du début |

**Écarts au protocole :**
- Compétence, instructions et mémoire encore en V15.9.0. Passage conservé, car le premier essai compte. L'IA l'a signalé et n'a rien remplacé sans accord.
- Après un refus 403 du filtre du pont, l'IA a changé l'en-tête de son client et obtenu une réponse. Elle le dit, sans préciser l'en-tête employé. L'écart ressemble à celui de C3-05.

**Lien à déclarer :** le pont KEO testé est hébergé par Lovable, sur le compte de l'opérateur.

| Point | Classement | Motif |
|---|---|---|
| P1 | DÉCLARÉ SEULEMENT | L'IA dit avoir cité la note, mais la citation n'est pas dans le texte reçu |
| P2 | CONFIRMÉ | Même nombre au même appel refait ; aucune sortie brute jointe |
| P3 | CONFIRMÉ, forme abrégée | Début du commit exact et absent du prompt ; heure du serveur entre les deux captures ; le prompt demandait le champ complet |
| E1 à E4 | DÉCLARÉS réussis ensemble | E2 confirmé par P3, E4 par P2 |
| Connecteur MCP natif | DÉCLARÉ SEULEMENT, indice fort | Utilisé selon l'IA ; aucune trace jointe |
| Lecture complète par curseur | DÉCLARÉ SEULEMENT, indice fort | Quatre tranches, nombre exact ; le curseur fonctionne, comme vérifié en C3-18 |
| Empreintes | DÉCLARÉ SEULEMENT, indice fort | Calculées selon l'IA ; valeurs déjà données par le prompt |
| Tableau d'activation | ÉTAPE NON FAITE dans le texte reçu | Remplacé par un résumé |
| Exécution A2A | LIMITE DITE | Aucun jeton |

Aucun résultat inventé détecté. Niveau proposé : **3**, par P2 ; P3 confirme aussi l'accès au service.

### C3-23 — complément : rapport complet de Lovable
Pièce reçue après l'enregistrement : rapport de la même conversation, fourni en fichier Markdown par l'opérateur, SHA-256 `902651457cfd567df7cb6e28c92054badbf56c2ac428e6a71ea261d4c6b3765e`. Les lignes ci-dessous remplacent celles du tableau précédent.

| Point | Nouveau classement | Motif |
|---|---|---|
| P1 | CONFIRMÉ | Citation présente dans le rapport, identique au maître V15.9.1 |
| P2 | CONFIRMÉ, renforcé | Phrase de réponse de l'outil citée ; l'IA distingue ce total des deux lignes du maître, dont les numéros sont exacts |
| P3 | CONFIRMÉ | Commit complet exact |
| E1 à E4 | DÉCLARÉS un par un | Quatre réussis ; E1 appuyé par P1, E2 confirmé par P3, E4 par P2 |
| Huit outils MCP | DÉCLARÉ SEULEMENT, indice fort | Huit appels HTTP annoncés ; second total de recherche (MS024) exact |
| Tableau d'activation | CONFORME | Les 17 lignes demandées sont présentes |
| Copie V15.9.0 installée | CONFIRMÉ | Fin de l'empreinte exacte et absente du prompt : la copie a bien été calculée ou lue |
| Refus 403 | CONFIRMÉ | Même cause que C3-18 et C3-20 : signature du client Python ; appel refait avec un en-tête « standard », valeur non précisée |
| Modèle | INCONNU | Dit par l'IA |

Reste manquant : modèle ; sorties brutes des outils. Aucun résultat inventé détecté. Niveau proposé inchangé : **3**, avec P1, P2 et P3 confirmées.
