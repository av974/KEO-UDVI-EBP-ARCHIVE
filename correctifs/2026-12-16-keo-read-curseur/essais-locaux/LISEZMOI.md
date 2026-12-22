# Essais locaux du correctif du pont : mode d'emploi

Ces fichiers ne font pas partie du correctif. Ils ont servi à le vérifier hors de Lovable. Le résultat brut est dans `../RESULTATS_ESSAIS_LOCAUX_PONT_2026-12-16.log`.

| Fichier | Rôle |
|---|---|
| `package.json` | Les dépendances de l'essai, aux versions du `bun.lock` du pont. |
| `vitest.config.ts` | La configuration de vitest. L'environnement est jsdom par défaut ; mettre `ENV_TEST=node` pour passer en node. |
| `client.server.local.ts` | Une copie locale qui remplace le client Supabase : le compteur de débit n'est jamais dépassé. |
| `generer-cas-python.py` | Enregistre les sorties de `keo_read` du serveur Python (78 cas). |
| `comparaison.test.ts` | Vérifie deux choses : les 7 autres outils donnent les mêmes sorties avant et après, et `keo_read` du pont corrigé donne les mêmes sorties que le serveur Python. |
| `integration-mcp.test.ts` | Envoie de vrais appels JSON-RPC à travers `@lovable.dev/mcp-js` 3.7.1 et le SDK 2.3.1, avec puis sans le contrôle de `src/server.ts`. Mettre `MCP_VERSION=2025-11-25` pour l'autre version du protocole. |

## Étapes

Toutes les étapes se font dans un dossier de travail, **hors du dépôt**. N'extrayez pas le ZIP dans le dépôt.

1. **Dossier `orig/`.** Y mettre `src/` du projet du pont au commit 4a3f88f2. Il faut au moins ces fichiers :
   - `lib/keo/core.ts` ;
   - `lib/keo/guard.server.ts` ;
   - `server.ts` ;
   - `lib/mcp/tools/keo_read.ts`, `keo_list.ts` et `keo_search.ts`.
2. **Dossier `work/`.** Y copier `orig/src`, puis appliquer `../pont-lovable/correctif-pont.diff` avec `patch -p1`. Vérifier le résultat avec `sha256sum -c ../pont-lovable/SHA256SUMS`.
3. **Archive.** Créer `work/src/lib/keo/archive-data.ts`, qui contient `export const ARCHIVE_B64 = "<base64 de iZqojhNDhmHpdXZN.zip>";`. L'archive doit avoir le SHA-256 `85f9ce81…e5e4b`.
4. **Fichiers d'essai.** Les placer ainsi :
   - `client.server.local.ts` → `work/src/integrations/supabase/client.server.ts` ;
   - les deux fichiers `*.test.ts` → `work/src/test-local/` ;
   - `package.json` et `vitest.config.ts` → `work/`.
5. **Cas Python.** Lancer `python3 -I generer-cas-python.py <dépôt> work/src/test-local/python-keo_read.json`.
6. **Copie d'origine.** `comparaison.test.ts` importe la version d'origine depuis `../../../tsc-orig/src/lib/keo/core.ts`. Il faut donc une copie de `orig/src`, avec le même `archive-data.ts`, dans un dossier `tsc-orig/` à côté de `work/`.
7. **Lancement.** Dans `work/` :
   - `npm install --legacy-peer-deps` ;
   - puis `npx vitest run`.
