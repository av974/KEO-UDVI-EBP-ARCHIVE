# Correctif `keo_read` — captures des 4 appels HuggingChat, 2026-12-17

Complément de `HUGGINGCHAT_2026-12-17.md` et de `HUGGINGCHAT_CAPTURES_2026-12-17.md`, qui restent inchangés. Ces nouvelles captures montrent ce qui manquait : les 4 appels, ouverts, avec leurs arguments.

## État

| Point | État |
|---|---|
| 4 appels `keo_read` de HuggingChat, avec leurs arguments et leurs sorties | Preuve humaine : 7 captures de l'utilisateur |
| Mêmes arguments rejoués ici sur le serveur Python | Mêmes en-têtes de sortie [RÉEL NATIF] |
| Défaut signalé au départ (huit fois la tranche 0–60000) | Absent de cet essai : 4 tranches différentes, la dernière avec `nextCursor=null` |
| Essai dans HuggingChat lui-même | Non refait d'ici [INDISPONIBLE ICI] |

## Captures reçues

Ce sont les empreintes des copies reçues ici ; l'application d'envoi a pu réduire les images. Les images ne sont pas versées au dépôt, car elles montrent la barre d'état du téléphone.

| Nom d'envoi | Taille reçue | Dimensions | SHA-256 de la copie reçue | Ce qu'on y voit |
|---|---|---|---|---|
| `1000057289.jpg` | 166 365 octets | 1159 × 2576 | `b1519af87de8eb40e91f59dbd8b03db51aab70a00f452bf2b8ecac842e0c0715` | Appel 4 : arguments et sortie |
| `1000057288.jpg` | 165 319 octets | 1159 × 2576 | `1e918723089a813cd8982ed6898fb69bfc12533951e293ca04291b93648770e1` | Appel 3 : arguments et sortie |
| `1000057287.jpg` | 183 348 octets | 1159 × 2576 | `35465c4bc191a511b3d28c1f1b46dcacc354138f44af18fcb7023b4d981da553` | Appel 2 : arguments et sortie |
| `1000057286.jpg` | 164 917 octets | 1159 × 2576 | `ec6ad967099f386f03fa0b94663e942f9a5e0de1a95ed2b60661cd7520e0b554` | Appel 1 : arguments et sortie |
| `1000057285.jpg` | 158 551 octets | 1159 × 2576 | `a4bd5d78d11781fac2065d511daab4103836074b69d7adcf9e12c18dcd3477fc` | Demande envoyée ; « Called 4 tools », ouvert |
| `1000057284.jpg` | 145 661 octets | 1159 × 2576 | `1c40f97d00b46cd996e78c61300460511dccdef4f7fe3d95425c54fe4473af8b` | Réglages MCP : le serveur « Keo » |
| `1000057283.jpg` | 140 919 octets | 1159 × 2576 | `4d5be0de311f919d441604d2be3f728d34f04ce170b4b1dea09521fa2c6baa1c` | Réglages MCP : 3 serveurs, 3 actifs |

## Ce qu'elles montrent (lu sur les captures)

- **Demande**, précédée de trois mentions « @… » de dépôts Hugging Face du projet : « Lis le fichier KEO-UDVI-EBP_maitre-master.zip/KEO-UDVI-EBP_maitre-master/keo-udvi-ebp.md en entier avec keo_read : à chaque réponse, renvoie la valeur nextCursor dans cursor, jusqu'à nextCursor=null. Donne la liste des tranches lues. »
- **Déroulé** : « Called 4 tools », ouvert, liste quatre fois « Called tool `keo_read` », entre des étapes « Thinking ». Aucun autre outil n'a été appelé.
- **Les 4 appels** : aucun appel n'utilise `offset`.

| Appel | Arguments | En-tête de la sortie (après le chemin) |
|---|---|---|
| 1 | `path` seul | `caractères 0-60000 sur 180648 \| nextCursor=k1NjAwMDAuNjAwMDAuODQyYTUzZGQ (ou offset=60000)` |
| 2 | `path`, `cursor` = `k1NjAwMDAuNjAwMDAuODQyYTUzZGQ` | `caractères 60000-120000 sur 180648 \| nextCursor=k1MTIwMDAwLjYwMDAwLjg0MmE1M2Rk (ou offset=120000)` |
| 3 | `cursor` = `k1MTIwMDAwLjYwMDAwLjg0MmE1M2Rk`, `path` | `caractères 120000-180000 sur 180648 \| nextCursor=k1MTgwMDAwLjYwMDAwLjg0MmE1M2Rk (ou offset=180000)` |
| 4 | `cursor` = `k1MTgwMDAwLjYwMDAwLjg0MmE1M2Rk`, `path` | `caractères 180000-180648 sur 180648 \| nextCursor=null (fin du fichier)` |

- **Réglages MCP de HuggingChat** : 3 serveurs configurés et actifs.
  - 2 serveurs de base : « Web Search (Exa) » et « Hugging Face ».
  - 1 serveur personnalisé, « Keo », qui pointe vers l'adresse **publiée** du pont, et non vers une adresse `id-preview-…`.
  - Son état de santé est affiché « Unknown ». INTERPRÉTATION : le contrôle de santé n'a pas été lancé ; ce n'est pas une panne, puisque les 4 appels ont abouti.

## Vérification faite ici (2026-12-17, 01:16 UTC)

```
python3 -I essais-en-ligne/verifier_captures_huggingchat.py <dépôt>
```

Le script rejoue les 4 jeux d'arguments sur le serveur Python. Il compare aussi les textes lisibles sur les captures, recopiés à la main, au maître.

```
== 1. Mêmes arguments rejoués sur le serveur Python : en-tête identique à celui des captures ?
appel 1 : arguments ['path'] | identique
appel 2 : arguments ['cursor', 'path'] | identique
appel 3 : arguments ['cursor', 'path'] | identique
appel 4 : arguments ['cursor', 'path'] | identique

== 2. Début de chaque tranche lu sur les captures : présent exactement à la limite ?
tranche à 0 : identique (48 caractères comparés)
tranche à 60000 : identique (308 caractères comparés)
tranche à 120000 : identique après normalisation (– → -, É → E) (208 caractères comparés)
tranche à 180000 : identique (311 caractères comparés)

== 3. Autres passages lisibles : tranche où ils se trouvent
sortie de l'appel 1 : 1 occurrence(s) exacte(s), 1 après normalisation ; tranche(s) [1]
sortie de l'appel 1 (bas de la zone affichée) : 0 occurrence(s) exacte(s), 1 après normalisation ; tranche(s) [1]
sortie de l'appel 2 (bas de la zone affichée) : 1 occurrence(s) exacte(s), 1 après normalisation ; tranche(s) [2]
```

Le premier passage du script a donné 2 écarts, qui venaient de ma recopie et non du serveur :
- j'avais tapé « - » au lieu du tiret « – » de « P926–P960 » ;
- j'avais tapé « Etat » au lieu de « État ».

L'affichage des captures ne permet pas de distinguer ces caractères. Le script compare donc aussi après avoir confondu ces deux paires de caractères, et le dit dans sa sortie.

## Bilan

- [FAIT] HuggingChat a chaîné les 4 appels par `cursor` seul. Chaque `cursor` envoyé est le `nextCursor` reçu à l'appel précédent.
- [FAIT] Les 4 en-têtes affichés sont exactement ceux que le serveur produit pour ces arguments.
- [FAIT] Le début de chaque tranche affichée tombe exactement à 0, 60000, 120000 et 180000.
- Le défaut de départ, la même tranche 0–60000 renvoyée huit fois, n'apparaît plus dans HuggingChat avec le pont publié.
- Les réserves de `HUGGINGCHAT_CAPTURES_2026-12-17.md` sur les arguments et le nom des outils sont levées par ces captures.

L'IA vérifie. L'humain valide.
