# CHANGELOG — KEO_PLUGINS

## Conversion 2026-12-09 — build KEO-01

Source : `keo-udvi-ebp.md` V15.7.4-FINALE (2026-11-13).

### Opérations

1. Copie byte-identique de la source (`source/`), empreinte normalisée vérifiée par `tests/run-structure-tests.py` (P01, P04).
2. Découpage des besoins d'intégration réels : vérification web §6.7/§17.1, fichiers §6.6/MS023/MS024, empreinte §7.2.1, MCP §12.4, A2A §12.3/§12.4.
3. Schémas JSON descriptifs (manifest d'outil, statuts, vérification de source) ; gabarit OpenAPI marqué non déployé.
4. Adaptateurs plateforme (Dola, Claude, OpenAI, Gemini, Mistral, Qwen, DeepSeek, Grok) avec sources officielles datées du 2026-12-09 et statuts VÉRIFIÉ / PARTIEL / NON VÉRIFIÉ.
5. Contrôles de sécurité §6.5 adaptés en contrôles de conception (non certifiants) et politique de secrets.

### Éléments non revendiqués

- Aucun serveur MCP démarré ; aucun agent A2A déployé ; aucune connexion web réelle ; aucun fichier utilisateur traité ; aucune clé fournie.
- Aucun format « Plugin ZIP » universel présumé importable.

### Versionnage

- Version de conversion : `15.7.4-build.1` (patch technique, §16.2).
