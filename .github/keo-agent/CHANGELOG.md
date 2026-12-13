# CHANGELOG — KEO_AGENT

## Conversion 2026-12-09 — build KEO-01

### Opérations

1. Copie byte-identique de `source/keo-udvi-ebp.md` (empreinte normalisée vérifiée A01).
2. Extraction textuelle des sections §2–§13, §15–§22 dans `workflows/`, `commands/`, `frameworks/`, `knowledge/`, `security/`, `orchestration/`.
3. Rédaction de `AGENT.md`, `agent.yaml` (manifeste honnête : outils `HOST_DEPENDENT_NOT_CONNECTED`, `NOT_CONFIGURED_NO_CREDENTIALS`), `SYSTEM_INSTRUCTIONS.md`.
4. Politiques : sécurité, limites professionnelles, consentement/confidentialité ; défense d'injection ; protocole outils.
5. Rôles d'orchestration étiquetés `MULTI_IA_SIMULÉ` par défaut ; gabarit §12.5 conservé.
6. Matrices `coverage-matrix.csv` (25 entrées), `compatibility.csv`, `limitations.csv` ; tests structurels A01–A10 tous `PASS`.

### Non-revendications

- Pas d'agent déployé, pas de second modèle, pas de connecteur actif, pas de certification.
- Scénarios comportementaux SA1–SA12 : `NON TESTÉ` hors hôte (§6.2).

### Versionnage

`15.7.4-build.1` (patch technique, §16.2).
