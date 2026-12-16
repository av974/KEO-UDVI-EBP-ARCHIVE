# Correctif `keo_read` : pagination par curseur (2026-12-16)

## État au 2026-12-16

| Où | État |
|---|---|
| Serveur MCP local `keo-local` (`.github/keo-mcp/keo_mcp_server.py`) | Corrigé et testé [RÉEL NATIF]. Commit 0c67a42, puis le commit de ce dossier. |
| Pont « KEO Knowledge Bridge » (projet Lovable) | Correctif prêt, testé ici sur une copie locale [RÉEL NATIF]. **Pas encore appliqué ni publié** : en ligne [NON TESTÉ]. |
| HuggingChat | Pas testable d'ici [INDISPONIBLE ICI]. |

## En bref

- **Avant** : `keo_read` lisait au plus 60 000 caractères par appel. Pour avoir la suite, il fallait renvoyer `offset`. Cette indication n'apparaissait qu'à la toute fin de la réponse : `[suite : offset=60000]`.
- **Maintenant** : la **première ligne** de chaque réponse donne `nextCursor`. On le renvoie tel quel dans `cursor`, jusqu'à `nextCursor=null`. L'ancienne méthode par `offset` marche toujours.
- **Curseur invalide** : erreur JSON-RPC `-32602` (Invalid params).

## 1. Problème signalé

[RAPPORTÉ — NON REPRODUIT] HuggingChat a reçu huit fois la même tranche 0–60000 du maître.

## 2. Cause

**FAIT.** Le pont en ligne (commit Lovable 4a3f88f2) respecte `offset`.

- Essai fait le 2026-12-16 avec le connecteur, avant ce correctif : `keo_read` avec `offset=60000` et `limit=300` a donné les caractères 60000–60300, identiques à ceux de `keo-local`.
- Le code du pont ne contient aucune tranche 0–60000 fixe.

Le serveur ne tourne donc pas en rond de lui-même.

**FAIT.** Avant le correctif, rien n'aidait un client à lire la suite :

- le schéma de l'outil n'avait pas de `cursor` ;
- la description ne parlait pas de tranches ;
- la seule indication de suite était la dernière ligne d'une réponse de 60 000 caractères.

**HYPOTHÈSE** (la plus probable, non vérifiable ici). Le client n'a pas renvoyé `offset`, et son modèle a refait le même appel. Cause possible : une sortie d'outil trop longue, coupée par le client, ce qui cache la ligne finale `[suite : offset=N]`.

- Le code de HuggingChat n'a pas été examiné : il est hors du périmètre autorisé de cette session.
- HuggingChat ne peut pas être testé d'ici.

**FAIT (spécification MCP).** Dans MCP, la pagination `cursor` / `nextCursor` concerne les opérations de liste : `resources/list`, `resources/templates/list`, `prompts/list` et `tools/list`. Elle ne concerne pas les résultats d'outil.

Un client ne suit donc pas tout seul un `nextCursor` placé dans la réponse d'un outil : c'est son modèle qui doit le faire. Le correctif l'aide de trois façons :

- `nextCursor` est placé en **première ligne** de la réponse, donc visible même si la sortie est coupée ;
- la description de l'outil l'explique ;
- `limit` permet de demander des tranches plus petites, par exemple 7000.

Source : https://modelcontextprotocol.io/specification/2025-06-18/server/utilities/pagination, consultée le 2026-12-16.

## 3. Le contrat (identique sur les deux serveurs)

**Entrée de `keo_read`**

| Paramètre | Statut | Règle |
|---|---|---|
| `path` | obligatoire | — |
| `offset` | facultatif | — |
| `limit` | facultatif | 1 à 60000 |
| `cursor` | facultatif, **nouveau** | Le `nextCursor` reçu, tel quel. Ne pas le mettre avec `offset`. |

**Sortie.** Une seule zone de texte, comme avant :

```
[<chemin> | caractères 0-60000 sur 180648 | nextCursor=k1NjAwMDAuNjAwMDAuODQyYTUzZGQ (ou offset=60000)]
<tranche>
[suite : offset=60000]
```

- **Dernière tranche** : la première ligne finit par `nextCursor=null (fin du fichier)]`, sans ligne `[suite : …]`.
- **Tranche exacte** : le texte après la première ligne, moins le suffixe `\n[suite : offset=N]` s'il est présent.
- **Curseur** : `k1` + base64url de « position.taille.marque ». La marque est faite des 8 premiers caractères hexadécimaux du SHA-256 du chemin.
- Un même curseur vaut sur les deux serveurs.
- Un curseur n'est ni un secret ni une signature : il ne donne accès à rien de plus qu'`offset`.

**Règles**

- Sans `cursor` : première tranche, comme avant. Un `cursor` vide compte comme absent.
- `cursor` avec `limit` : `limit` l'emporte.
- **Erreur `-32602`**, avec le message `Invalid params: [BLOQUÉ] …`, dans ces cas :
  - curseur de format inconnu ;
  - curseur d'un autre fichier ;
  - curseur hors limites ;
  - `offset` et `cursor` ensemble ;
  - `offset` négatif ;
  - `limit` inférieur à 1.
- **Autres refus inchangés** : chemin absent, fichier binaire, chemin hors dépôt. Ils donnent un résultat `isError`, comme avant.

## 4. Serveur local Python : fait

Fichiers : `.github/keo-mcp/keo_mcp_server.py` et `.github/keo-mcp/test_keo_mcp_server.py`.

- Une nouvelle exception `InvalidParams` est transformée en erreur JSON-RPC `-32602` par la boucle stdio.
- Ce dossier ajoute deux alignements avec le pont :
  - seul un `cursor` vide ou absent compte comme absent ; `0` ou `[]` sont refusés ;
  - la lecture d'`offset` est de nouveau celle d'origine, sauf `offset: null`, qui vaut maintenant 0 (avant, il arrêtait le serveur).

## 5. Pont Lovable : prêt, pas encore appliqué

Le correctif modifie 4 fichiers et ajoute 1 fichier de test. Ils sont dans `pont-lovable/fichiers-corriges/`, avec le diff `pont-lovable/correctif-pont.diff`.

- **`src/lib/keo/core.ts`** : même code de curseur que le serveur Python ; ajout de `verifierLecture`.
- **`src/lib/mcp/tools/keo_read.ts`** : `cursor` est ajouté au schéma, avec son motif, et la description est complétée.
- **`src/lib/keo/guard.server.ts` et `src/server.ts`** : ajout de `refusParametresMcp`. Pourquoi :
  - le SDK MCP du pont (`@modelcontextprotocol/server` 2.3.1, version de `bun.lock`) transforme toute erreur d'outil, validation comprise, en résultat `isError` ;
  - c'est un FAIT : lu dans le code du SDK, puis observé en local (section 6) ;
  - pour garder `-32602`, le contrôle se fait donc **avant** la bibliothèque, juste après la garde de `/mcp` ;
  - pour toute autre requête, ou tout imprévu, il ne fait rien, et la bibliothèque répond comme avant.
- **`src/test/keo-read-curseur.test.ts`** : 21 tests.
- **Pas touchés** : `src/routes/mcp.ts`, qui est généré, et `.lovable/mcp/manifest.json`, régénéré par le module Vite.

## 6. Preuves

Les journaux bruts sont dans ce dossier.

**Serveur Python** : `RESULTATS_PYTHON_2026-12-16.log` et `RESULTATS_E2E_A2A_2026-12-16.log`.

| Contrôle | Résultat |
|---|---|
| Tests unitaires | 15 tests OK. Ils couvrent : suivre `nextCursor` jusqu'à `null` redonne le maître octet pour octet (SHA-256 `859b4e11…`, en 4 appels, puis en 26 appels avec `limit=7000`) ; 11 cas invalides donnent `-32602` ; un essai passe par le vrai protocole stdio. |
| Vérificateur du dépôt | 22/22 |
| Test de bout en bout A2A | 44/44. Ce test lit le maître par `offset` à travers ce serveur. |

**Pont, essai local** : `RESULTATS_ESSAIS_LOCAUX_PONT_2026-12-16.log`.

L'essai porte sur les fichiers du commit 4a3f88f2 corrigés, avec les mêmes versions que `bun.lock` : vitest 4.1.12, zod 4.6.7, fflate 0.8.4, @lovable.dev/mcp-js 3.7.1, SDK 2.3.1.

| Contrôle | Résultat |
|---|---|
| Nouveau test (jsdom, environnement du projet) | 21/21 |
| Même test (node) | 21/21 |
| Pont corrigé comparé au serveur Python, 78 cas de `keo_read` | 76 sorties identiques au caractère près, plus 2 refus aux messages identiques |
| Appels JSON-RPC à travers la vraie bibliothèque du pont, protocoles 2025-06-18 et 2025-11-25 | 5/5 pour chaque version. Le maître est reconstitué par `nextCursor`. `-32602` est obtenu avec le contrôle de `server.ts`, et `isError` sans lui (constat). |
| Vérification de types `tsc` (options strictes du projet) | 0 erreur |
| Le diff appliqué au commit 4a3f88f2 | Redonne exactement les fichiers de `SHA256SUMS` (5/5) |

## 7. Les autres outils ne sont pas affectés

| Où | Vérification |
|---|---|
| Python | 99 appels des 7 autres outils donnent la même sortie avant et après, et leurs schémas sont identiques. `keo_read` par `offset` donne la même tranche et le même suffixe : seule la première ligne change. |
| Pont | Les mêmes 99 appels sont identiques avant et après. Dans `tools/list`, les schémas de `keo_list` et de `keo_search` n'ont pas changé. Leurs appels JSON-RPC répondent comme avant. Le contrôle préalable laisse passer tous les autres outils. |
| Orchestrateurs | Les orchestrateurs A2A (Python et pont) lisent par `offset` et le suffixe `[suite : …]` : ils ne changent pas. Test de bout en bout : 44/44. |

## 8. Mettre à jour le pont (Lovable)

**Choix A (recommandé)** : je m'en charge si vous me dites oui.

1. J'envoie `pont-lovable/message-pour-lovable.md` à l'agent Lovable. **Cela consomme des crédits Lovable.**
2. Je relis les fichiers modifiés et je compare leurs empreintes à `pont-lovable/SHA256SUMS`.
3. Publication : bouton « Publish » de Lovable, ou par le connecteur avec votre accord.
4. Test en ligne, comme décrit en section 9 C.

**Choix B (à la main)**

1. Ouvrez le projet « KEO Knowledge Bridge » dans Lovable.
2. Collez dans la discussion le texte de `pont-lovable/message-pour-lovable.md`, à partir de « Correctif de l'outil MCP ».
3. Quand l'agent a fini, cliquez sur « Publish ».

## 9. Tester

**A. Serveur Python** (depuis la racine du dépôt)

```
python3 -B .github/keo-mcp/test_keo_mcp_server.py
python3 -B .github/keo-ci/verifier_keo.py
```

**B. Pont, en local** (avant l'envoi à Lovable)

1. Copier le projet du pont, puis y mettre les fichiers de `pont-lovable/fichiers-corriges/`, ou appliquer `correctif-pont.diff` avec `patch -p1`.
2. Lancer `vitest run`.
3. Les essais supplémentaires, avec leur mode d'emploi, sont dans `essais-locaux/`.

**C. En ligne, après publication** (avec un assistant connecté au pont)

1. `keo_read` avec `path = KEO-UDVI-EBP_maitre-master.zip/KEO-UDVI-EBP_maitre-master/keo-udvi-ebp.md`. La première ligne attendue contient `caractères 0-60000 sur 180648 | nextCursor=k1NjAwMDAuNjAwMDAuODQyYTUzZGQ (ou offset=60000)`.
2. Renvoyer ce `nextCursor` dans `cursor`. Attendu : `caractères 60000-120000`.
3. Continuer jusqu'à `nextCursor=null`. Attendu : 4 appels, aux positions 0, 60000, 120000 et 180000, la dernière tranche finissant à 180648.
4. Envoyer `cursor = pas-un-curseur`. Attendu : erreur `-32602 Invalid params: [BLOQUÉ] cursor invalide : format inconnu`. Selon le client, elle s'affiche comme une erreur de l'outil.
5. Appeler `keo_status`, `keo_list` et `keo_search`. Attendu : les mêmes réponses qu'avant.

**D. HuggingChat**

Texte à coller :

> Avec l'outil keo_read, lis en entier le fichier KEO-UDVI-EBP_maitre-master.zip/KEO-UDVI-EBP_maitre-master/keo-udvi-ebp.md. À chaque appel, renvoie dans cursor le nextCursor de la première ligne, jusqu'à nextCursor=null. Donne ensuite la liste des positions « caractères a-b » de chaque appel.

- **Attendu** : 0-60000, 60000-120000, 120000-180000, 180000-180648.
- **Si une réponse semble coupée** : ajouter `limit: 7000`. Il faut alors 26 appels.
- **Adresse** : HuggingChat doit utiliser l'adresse **publiée** du pont, suivie de `/mcp`.
  - L'adresse `id-preview-4a3f88f2--…` affichée sur la page du pont semble liée au commit 4a3f88f2 (INTERPRÉTATION).
  - Elle peut donc rester sur l'ancienne version.

## 10. Limites et points contestés

- **[CONTESTÉ] `-32602` pour un argument d'outil invalide.**
  - La version 2025-06-18 de MCP range les « Invalid arguments » parmi les erreurs de protocole (JSON-RPC) : https://modelcontextprotocol.io/specification/2025-06-18/server/tools.
  - La version 2025-11-25 dit l'inverse : une erreur de validation d'entrée **devrait** être une erreur d'exécution d'outil (`isError`), pour que le modèle puisse se corriger. Voir le point 5 des changements mineurs, SEP-1303 : https://modelcontextprotocol.io/specification/2025-11-25/changelog. Pages consultées le 2026-12-16.
  - Le code `-32602` « curseur invalide » vient de la pagination des **listes**.
  - J'ai gardé `-32602`, comme demandé. Passer à `isError` est possible sur demande :
    - côté Python : une clause à changer ;
    - côté pont : retirer l'appel à `refusParametresMcp` dans `src/server.ts`.
- **Pont**, cas où l'erreur n'est pas `-32602` :
  - `-32602` ne vaut que pour une requête simple qui passe par `src/server.ts` ;
  - un lot JSON-RPC, ou un appel direct à la bibliothèque, donne `isError` avec le même message.
- **`limit` > 60000**, différence qui existait déjà :
  - le serveur Python et le cœur du pont le ramènent à 60000 ;
  - la couche MCP du pont (Zod) le refuse (`isError`).
- **Orchestrateurs** : ils retirent les retours à la ligne situés juste avant `[suite : …]`. Fragilité qui existait déjà, et qui n'est pas modifiée ici :
  - si une tranche finissait juste après un retour à la ligne, ce retour serait perdu ;
  - aujourd'hui, les 4 fichiers qu'ils lisent se reconstituent exactement (SHA-256 vérifié) ;
  - un client qui suit `nextCursor` et retire exactement le suffixe n'est pas concerné.
- **Non testé** : le pont en ligne après le correctif, et HuggingChat.
- `README-MCP.md` n'est pas modifié : ce dossier le complète.

## Fichiers de ce dossier

| Fichier | Contenu |
|---|---|
| `LISEZMOI.md` | Ce rapport. |
| `RESULTATS_PYTHON_2026-12-16.log` | Serveur Python : tests unitaires, vérificateur, comparaison avant/après, bilan de bout en bout. |
| `RESULTATS_E2E_A2A_2026-12-16.log` | Journal complet du test de bout en bout A2A (44/44). |
| `RESULTATS_ESSAIS_LOCAUX_PONT_2026-12-16.log` | Pont : tous les essais locaux, sortie brute. |
| `pont-lovable/message-pour-lovable.md` | Le message prêt à envoyer à l'agent Lovable. |
| `pont-lovable/correctif-pont.diff` | Le diff par rapport au commit Lovable 4a3f88f2. |
| `pont-lovable/fichiers-corriges/` | Les 5 fichiers après correction. |
| `pont-lovable/SHA256SUMS` | Les empreintes de ces 5 fichiers. |
| `essais-locaux/` | Les essais supplémentaires : comparaisons, appels JSON-RPC réels, cas Python. |

L'IA vérifie. L'humain valide.
