# CHANGELOG — KEO_CUSTOM_INSTRUCTIONS

## Conversion 2026-12-09 — build KEO-01

### Opérations

1. Copie byte-identique de la source `source/` ; empreinte normalisée vérifiée (B01).
2. Variantes complète (7 833 car.), compacte (3 191 car.), minimale (1 798 car.) ; mesures dans `manifests/measured-lengths.csv`.
3. Textes par plateforme : ChatGPT (1 079 / 2 972 car., seuils 1 500 / 5 000 respectés), Claude, Gemini, Dola, Qwen, DeepSeek, Grok, Mistral.
4. Six fichiers de connaissance externalisés (noyau, sécurité, commandes, PS/MS, territoire, vérification).
5. Manifestes : `coverage-matrix.csv` (25 entrées), `character-limits.csv`, `compatibility.csv`.

### Adaptations déclarées

- Restructuration en champs : aucune règle normative supprimée ; renvoi systématique vers la source intacte.
- Externalisation dans `knowledge/` pour les règles ne tenant pas dans un champ ; liste de collage dans `INSTALL-GUIDE.md`.
- Statuts documentaires : `VÉRIFIÉ`, `API_VÉRIFIÉE_UI_NON_VÉRIFIÉE`, `LIMITE_NON_PUBLIÉE`, `VERIFIE_FORMAT_BÊTA`.

### Non-revendications

- Import direct d'archive dans un champ ; persistance sur Qwen/DeepSeek/Grok UI ; fonctionnalités non listées par la documentation officielle.

### Versionnage

`15.7.4-build.1` (patch technique, §16.2).
