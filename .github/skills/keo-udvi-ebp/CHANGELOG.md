# CHANGELOG — KEO_SKILL

## Conversion 2026-12-09 — build KEO-01

Source : `keo-udvi-ebp.md` V15.7.4-FINALE (2026-11-13), signature `KEO-UDVI-EBP-V15.7.4-FINALE-2026-11-13`.

### Opérations réalisées

1. Copie byte-identique de la source dans `source/keo-udvi-ebp.md` (empreinte vérifiée, voir `MANIFEST.md`).
2. Découpage textuel des sections §S, §S.1, §0–§22 en `references/` (16 fichiers) ; aucun contenu normatif modifié.
3. Rédaction du `SKILL.md` : frontmatter YAML (`name`, `description`, `metadata`) + instructions opérationnelles par renvois (divulgation progressive).
4. Rédaction de `README.md`, `INSTALL.md` (sources officielles datées et statuts), manifestes `coverage-matrix.csv`, `correspondence-matrix.csv`, `limitations.csv`.
5. Spécifications de tests dans `tests/` et script de tests structurels `tests/run-structure-tests.py` exécuté au build.

### Adaptations déclarées (aucun changement normatif)

- Restructuration en arborescence Skill (YAML + références) : type `ADAPTATION FORMAT`.
- En-têtes de présentation ajoutés au-dessus de chaque extrait de référence : type `MÉTADONNÉE AJOUTÉE`.
- Tableaux de couverture, de correspondance et de limites : type `MANIFESTE EXTERNE` (§16.1 règle 3 : artefact externe, hors corps normatif).
- Scénarios de test comportemental non exécutés sur hôte : statut `NON TESTÉ` (§6.2).

### Écarts documentaires connus

- Limite de longueur de `description` Claude : 200 caractères (extrait d'article d'aide) contre 1024 caractères (guide PDF officiel) — revalidation recommandée ; description fournée sous les deux seuils.
- Dola Work Skills : fonctionnalité en bêta, disponibilité selon compte (documentation officielle).
- Aucun format officiel de « Plugin ZIP » ni d'« Agent ZIP » universel documenté pour Dola ; voir les packages Plugins et Agent.

### Versionnage du package

- Version de conversion : `15.7.4-build.1` (sémantique conforme §16.2 : correctif technique sans changement de règle normative = patch).
- Toute évolution d'une règle normative KEO provoque un incrément mineur ou majeur selon §16.2 et doit être répercutée dans la source maîtresse.
