# Correctif `keo_read` — captures de l'essai HuggingChat, 2026-12-17

Complément de `HUGGINGCHAT_2026-12-17.md`, qui reste inchangé.

## Captures reçues

L'utilisateur a envoyé 3 captures d'écran de téléphone le 2026-12-17.

- Les empreintes ci-dessous sont celles des copies reçues ici. L'application d'envoi a pu réduire les images : les originaux peuvent avoir d'autres empreintes.
- Les images ne sont pas versées au dépôt, car elles montrent aussi la barre d'état du téléphone. Seules leurs empreintes sont gardées.

| Nom d'envoi | Taille reçue | Dimensions | SHA-256 de la copie reçue |
|---|---|---|---|
| `1000057282.jpg` | 152 673 octets | 1159 × 2576 | `4e54f60719c6e16d8e14963222baf1b521ae02539b1546dad4dfccd4a114d00c` |
| `1000057281.jpg` | 191 425 octets | 1159 × 2576 | `36c4ad5ad48262233743a54abf306e285cf7c678543b0a1f256e02e4594a74b0` |
| `1000057280.jpg` | 172 102 octets | 1159 × 2576 | `4f80639b32b15f1bc0f3f2c1244305edb4d964a162ba28efd9a86d0b71d4976d` |

## Ce qu'elles montrent (lu sur les captures)

- Une conversation HuggingChat, sur huggingface.co/chat, intitulée « KEO-UDVI-EBP documentation ».
  - 3 serveurs MCP sont actifs (« MCP (3) »).
  - Le routeur « Omni » est sélectionné.
- Au-dessus de la réponse, la mention « Called 4 tools » est lisible, en partie masquée par l'en-tête.
- La réponse est celle relayée dans `HUGGINGCHAT_2026-12-17.md` :
  - 4 tranches, avec les 3 mêmes curseurs, puis `null` ;
  - « 4 appels `keo_read`, aucun `offset` utilisé (chaînage par `cursor` uniquement) ».
- Sous la réponse, l'interface indique : « agentic with DeepSeek-V4.1-Flash-1017 ». C'est le modèle qui a produit la réponse, selon HuggingChat.

## Ce qu'elles ne montrent pas

- **Les arguments des 4 appels** : le bloc « Called 4 tools » est replié.
  - L'usage de `cursor` repose sur la réponse du modèle.
  - Il repose aussi sur la concordance exacte des curseurs avec ceux du serveur, vérifiée dans `HUGGINGCHAT_2026-12-17.md`.
- **Le nom des 4 outils appelés** : avec 3 serveurs MCP actifs, que ce soient 4 appels `keo_read` au pont KEO est une INTERPRÉTATION. Elle est cohérente avec la réponse.

## Bilan

- **Niveau de preuve** : une capture humaine de l'interface, qui compte plus qu'un texte relayé, et une concordance exacte des curseurs avec le serveur.
- **Défaut de départ** : dans cet essai HuggingChat, la même tranche 0–60000 n'est pas revenue huit fois. Le maître a été lu en 4 tranches différentes, jusqu'à `nextCursor=null`.
- **Statuts** :
  - essai HuggingChat : [RAPPORTÉ — NON REPRODUIT], appuyé par 3 captures ;
  - essais en ligne faits d'ici : [RÉEL NATIF] (`RESULTATS_EN_LIGNE_PONT_2026-12-17.log`).
- **Pour une preuve complète** :
  - ouvrir « Called 4 tools » et capturer les 4 appels avec leurs arguments ;
  - ou partager la conversation avec le bouton de partage de HuggingChat.

L'IA vérifie. L'humain valide.
