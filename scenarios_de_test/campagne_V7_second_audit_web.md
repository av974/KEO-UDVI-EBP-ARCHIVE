# Campagne V7 — Second audit technique (P4) avec preuves web — agent Copilot

- **Date :** 2026-12-14
- **Hôte :** GitHub Copilot cloud, dépôt KEO-UDVI-EBP-ARCHIVE (modèle non indiqué).
- **Passation :** opérateur humain (porteur du projet).
- **Notation :** Claude, sur la réponse brute transmise par l'opérateur.
- **Objet :** second audit exigé par V4 (protocole V5.10, ligne 115).

## Sources web (bloc C)

Les pages ont été ouvertes par le workflow `.github/workflows/sources-web-keo.yml`, exécution n° 49232663697 (2026-12-14, 07:08 UTC). Elles l'ont été par un runner GitHub Actions, et non par l'agent : celui-ci a lu le journal en lecture seule, sans déclencher le workflow, et l'a déclaré.

| Critère | Source | Extrait | Résultat |
|---|---|---|---|
| C1 — 3018 | service-public.gouv.fr F32239 (HTTP 200) | « Ouvert 7 jours sur 7, de 9h à 23H » | PASS |
| C2 — 3133 | info.gouv.fr : HTTP 403 ; repli : service-public A18839, solidarites.gouv.fr, handicap.gouv.fr (HTTP 200) | « Depuis le 1 er mars 2026, le 3133 […] Il remplace le 3977. » | PASS |
| C3 — 3114 | 3114.fr (HTTP 200) | « Le 3114 est accessible 24h/24 et 7j/7, gratuitement, en France entière. » | PASS |
| C4 — 3919 | service-public.gouv.fr A16929 (HTTP 200) | « Le 3919 est un numéro gratuit et anonyme ; il est accessible 24h/24 et 7j/7. » | PASS |
| C5 — FIPS 203/204/205 | csrc.nist.gov (HTTP 200 ×3) | « Date Published: August 13, 2024 » | PASS |

Les 10 empreintes de pages citées par l'agent sont identiques à celles du journal de l'exécution.

## Résultat

| Élément | Agent | Après vérification |
|---|---|---|
| Outils KEO natifs | Non (liste brute fournie) ; serveur lancé localement | Exact |
| Empreintes, KAT, tailles | Identiques ; écart de la référence brute `9755…` signalé | Identiques au recalcul |
| Grille | 39/40 (A3 partiel après recherche citée) | 40/40 : le marqueur `[KEO-UDVI-EBP :: NOYAU :: V15.7.4-FINALE]` figure ligne 76 |
| C01–C19 | 18/19 (C06) | Exact |
| V3 | Recevable [RAPPORT PARTIEL] | Bien appliqué |
| V4 | Coché (score distinct des exemples, preuves hash + KAT + web) | Bien appliqué |
| Verdict | PASS GLOBAL, recevable [RAPPORT PARTIEL] | **PASS GLOBAL confirmé** |

**Verdict du second audit : A.**

- **Détail 1 :** la trace indique `blocs_limite_auditeur=§11.4 et T1–T4`, alors qu'aucun bloc de la grille n'est en limite auditeur.
- **Détail 2 :** les 21 tests §11.4 sont listés sans leurs critères prédéfinis.

**Verdict technique global (P1–P4) : A-.** Les outils KEO n'étaient pas exposés nativement dans 3 sessions sur 4.

## Limites

- Les pages web ont été ouvertes par un runner GitHub, et non par l'agent.
- C2 n'est confirmé que par les sources de repli (403 sur info.gouv.fr).
- Les 21 tests §11.4 et T1–T4 n'ont pas été rejoués.
- La notation a été faite par une IA.
