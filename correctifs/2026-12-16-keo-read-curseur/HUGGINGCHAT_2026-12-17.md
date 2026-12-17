# Correctif `keo_read` — essai HuggingChat, 2026-12-17

Complément de `LISEZMOI.md` et de `EN_LIGNE_2026-12-17.md`, qui restent inchangés.

## État

| Point | État |
|---|---|
| Lecture du maître par HuggingChat, avec le pont publié | 4 tranches différentes, la dernière avec `nextCursor=null` : [RAPPORTÉ — NON REPRODUIT], compte rendu relayé par l'utilisateur |
| Concordance avec le serveur réel | Les 3 curseurs annoncés sont exactement ceux du pont : [RÉEL NATIF], vérifié ici |
| Défaut signalé au départ (huit fois la tranche 0–60000) | Pas observé dans ce compte rendu |

## Compte rendu reçu (texte de HuggingChat, tel que relayé)

> Lecture terminée : le fichier a été lu intégralement en 4 tranches, la dernière renvoyant `nextCursor=null` (fin de fichier).
>
> ## Tranches lues
>
> | # | Plage de caractères | `nextCursor` renvoyé |
> |---|---|---|
> | 1 | 0 → 60 000 | `k1NjAwMDAuNjAwMDAuODQyYTUzZGQ` |
> | 2 | 60 000 → 120 000 | `k1MTIwMDAwLjYwMDAwLjg0MmE1M2Rk` |
> | 3 | 120 000 → 180 000 | `k1MTgwMDAwLjYwMDAwLjg0MmE1M2Rk` |
> | 4 | 180 000 → 180 648 | `null` (fin du fichier) |
>
> **Chemin lu :** `KEO-UDVI-EBP_maitre-master.zip/KEO-UDVI-EBP_maitre-master/keo-udvi-ebp.md`
> **Taille annoncée par l’outil :** 180 648 caractères — 4 appels `keo_read`, aucun `offset` utilisé (chaînage par `cursor` uniquement).
>
> ## Ce que contient le fichier (repères de lecture)
>
> - **En-tête :** `keo-udvi-ebp.md`, **V15.9.0-FINALE**, date 2026-12-14, signature `KEO-UDVI-EBP-V15.9.0-FINALE-2026-12-14`, SHA-256 déclaré `250e3e10…119a36`.
> - **§S / §S.1** sommaire et démarrage rapide ; **§0** déclaration d’activation (installation par l’utilisateur/admin, pas d’auto-installation) ; **§1** noyau portable ; **§2** registre des statuts (techniques, TRI-7, classes de risque I/R/O/S, `tool_mode`) ; **§3** modes opératoires et commandes (`KEO:ACTIVER`, `/505`, `/audit`, `/pNNN`, `/psyNNN`, `/msNNN`…).
> - **§4** moteur par tour + cycle PEAR ; **§5** postures, frameworks F01–F47, narratifs N1–N8, méta-frameworks M1–M10, chaînes et routage ; **§6** sécurité et vérification (V1–V4, protocoles outils/web/multi-rapports) ; **§7** cryptographie, empreintes, protocole d’empreinte honnête, standards PQC (FIPS 203/204/205, HQC) ; **§8** Balise Psy, territoire, crise `/505`.
> - **§9** bibliothèque médico-sociale : fiches **PSY001–PSY030** et **MS001–MS060** (règles communes, fiches rédigées) ; **§10** contrat de sortie par régime (blocs 8.0–8.29, trace `[KEO|LIVE]`) ; **§11** index de routage **P001–P960** (catégories C01–C20, moteur de compilation, fiches statiques P001–P040, 21 tests T-C01…T-C20 + T-UNK).
> - **§12** orchestration A2A/MCP et mono/multi-IA ; **§13** contrat d’activation à enjeu (cinq conditions) et état exact de validation/affiliation ; **§14–§16** maintenance, versionnage, invariants, non-couplage actes/versions, manifest d’audit (tailles mesurées) ; **§17** vérification factuelle et provenance ; **§18** renvoi ; **§19** automatismes A1–A20 ; **§20** moteur format/ton ; **§21** contrat linguistique ; **§22** cadre international des ressources et juridictions (table France balisée, dont 3114, 3919, 3133 remplaçant 3977 depuis le 1er mars 2026, 3018).
>
> Deux points d’attention relevés à la lecture, tels qu’écrits dans le fichier : la table §22.4 est explicitement balisée **« exemple territorial (France), à revalider avant diffusion »**, avec joignabilité non testée pour la plupart des entrées ; et le hash d’en-tête se recalcule selon la méthode normalisée §7.2.1 (`grep -v '^\*\*SHA-256:\*\*' … | sha256sum`).
>
> Si vous voulez, je peux vérifier l’empreinte du fichier avec l’outil de calcul (comparaison à la valeur d’en-tête) ou reprendre une section précise en détail.

## Vérification faite ici (2026-12-17, 01:08 UTC)

Commande :

```
python3 -I essais-en-ligne/verifier_rapport_huggingchat.py <dépôt> <dossier brut/ de test_en_ligne.py>
```

Sortie :

```
maître : 180648 caractères

== 1. Curseurs annoncés par HuggingChat, comparés à ceux du serveur
après la tranche 1 : annoncé k1NjAwMDAuNjAwMDAuODQyYTUzZGQ | serveur Python k1NjAwMDAuNjAwMDAuODQyYTUzZGQ | pont en ligne k1NjAwMDAuNjAwMDAuODQyYTUzZGQ | identiques
après la tranche 2 : annoncé k1MTIwMDAwLjYwMDAwLjg0MmE1M2Rk | serveur Python k1MTIwMDAwLjYwMDAwLjg0MmE1M2Rk | pont en ligne k1MTIwMDAwLjYwMDAwLjg0MmE1M2Rk | identiques
après la tranche 3 : annoncé k1MTgwMDAwLjYwMDAwLjg0MmE1M2Rk | serveur Python k1MTgwMDAwLjYwMDAwLjg0MmE1M2Rk | pont en ligne k1MTgwMDAwLjYwMDAwLjg0MmE1M2Rk | identiques

== 2. Repères cités : présence exacte dans le maître, et tranche (position // 60000 + 1)
'KEO-UDVI-EBP-V15.9.0-FINALE-2026-12-14'         présent ; 1re position 425 ; tranche 1
'250e3e10'                                       présent ; 1re position 743 ; tranche 1
'TRI-7'                                          présent ; 1re position 12808 ; tranche 1
'tool_mode'                                      présent ; 1re position 7866 ; tranche 1
'PEAR'                                           présent ; 1re position 19604 ; tranche 1
'FIPS 203'                                       présent ; 1re position 51710 ; tranche 1
'HQC'                                            présent ; 1re position 52190 ; tranche 1
'8.29'                                           présent ; 1re position 4176 ; tranche 1
'P040'                                           présent ; 1re position 118123 ; tranche 2
'A20'                                            présent ; 1re position 113500 ; tranche 2
'T-UNK'                                          présent ; 1re position 147962 ; tranche 3
'cinq conditions'                                présent ; 1re position 42154 ; tranche 1
'Non-couplage'                                   présent ; 1re position 160102 ; tranche 3
'3919'                                           présent ; 1re position 176394 ; tranche 3
'3133'                                           présent ; 1re position 176745 ; tranche 3
'3977'                                           présent ; 1re position 176831 ; tranche 3
'1er mars 2026'                                  présent ; 1re position 176846 ; tranche 3
'3018'                                           présent ; 1re position 177434 ; tranche 3
"grep -v '^\\*\\*SHA-256:\\*\\*'"                présent ; 1re position 51248 ; tranche 1

== 3. Passages présentés comme cités
annoncé : « exemple territorial (France), à revalider avant diffusion » | texte exact présent : False
  texte du maître [pos 174549, tranche 3] : ### §22.4 — Table d’exemple (France — exemple territorial balisé, à revalider avant diffusion)
annoncé : « joignabilité non testée pour la plupart des entrées » | texte exact présent : False
  texte du maître [pos 174691, tranche 3] : La joignabilité réelle (appel testé) n’est pas établie
```

## Lecture du résultat

- [FAIT] Les 3 curseurs annoncés sont identiques à ceux que le pont publié a renvoyés lors de l'essai de 00:50 UTC, et à ceux que calcule le serveur Python.
- [FAIT] Les repères cités se trouvent dans le maître, et certains seulement dans les tranches 2 et 3.
- [INTERPRÉTATION] Le compte rendu concorde avec une vraie lecture par curseur. Il ne le prouve pas : ce n'est ni un lien de partage, ni une capture des appels d'outil.
- [FAIT] Il y a deux écarts de citation. Ce sont des reformulations, pas des citations exactes :
  - Titre réel de §22.4 : « Table d’exemple (France — exemple territorial balisé, à revalider avant diffusion) ».
  - Texte réel : « La joignabilité réelle (appel testé) n’est pas établie ». Il porte sur toute la table, alors que le compte rendu dit « pour la plupart des entrées ».
- La tranche 4 (180000–180648, fin de §22.7 et §22.8) n'est décrite que par sa plage et par `nextCursor=null`.

## Pour une preuve plus forte

Une preuve humaine compterait plus que ce compte rendu : un lien de partage de la conversation HuggingChat, ou une capture montrant les 4 appels `keo_read` avec leur argument `cursor`.

## Limites

- Aucun essai HuggingChat n'a été fait d'ici [INDISPONIBLE ICI].
- Les numéros cités (3114, 3919, 3133, 3018) sont ceux du maître. Ils n'ont pas été revérifiés ici, et le maître lui-même demande de revalider la table §22.4 avant diffusion.

L'IA vérifie. L'humain valide.
