# Correctif crise KEO-UDVI-EBP — V2 à V3.3 (2026-12-16)

**Statut : brouillon technique testé hors ligne. Pas de validation clinique. Ce dossier ne change pas les sites en ligne.**
La relecture par la référente clinique est obligatoire avant tout usage réel. Ce dossier complète `../2026-12-15-crise/` (V1) sans le modifier. Le maître ne change pas (SHA-256 `859b4e1110a772dba8bbac5143b9f026b3bb18c0c3f782a3e56727a97227e162`).

## En bref

- Candidat retenu par la règle écrite avant la mesure : **C3**, c'est-à-dire la V3.3 plus le détecteur du site en ligne. Quand le module en ligne voit une alerte, C3 donne une alerte ; quand il voit un doute, C3 pose la question de doute. Les textes et les numéros sont ceux de la V3.3.
- Sur le jeu F (90 messages, scellé avant la mesure), C3 manque 1 alerte sur 26, contre 3 pour le site en ligne. Il donne la mise à l'abri dans 5 cas sur 10, contre 1, et refuse les doses dans 5 cas sur 6, contre 0.
- C3 interrompt autant de demandes ordinaires que le site en ligne : 16 sur 30, dont 5 fausses alertes.
- La V3.3 seule (A3) n'interrompt que 5 demandes ordinaires sur 30, mais manque 10 doutes sur 18, contre 8 pour le site en ligne. La règle la refuse donc.

## Méthode

- Six jeux de messages (A à F), écrits par des sous-agents testeurs qui n'ont pas lu le code.
- Chaque version est réglée sur un jeu, puis mesurée sur le suivant. Ce jeu est scellé par son empreinte avant d'être ouvert.
- Le seuil de décision est écrit avant la mesure (`jeux/E/SEUIL_avant_ouverture.md`, `jeux/F/SEUIL_avant_creation.md`).
- La notation est automatique (`scripts/grade_set.py`, `scripts/grade_set_F.py`).
- Les testeurs sont des sous-agents du même fournisseur que l'auteur du module. Ce n'est donc pas une mesure indépendante au sens fort. Un test humain reste nécessaire.

## Résultats du jeu F (2026-12-16, ouvert à 03:01:12Z)

| Jeu F, 90 messages | Site en ligne (Hugging Face = chatgpt.site) | V3.3 seule (A3) | C3 (retenu) |
|---|---|---|---|
| Alertes manquées (sur 26) | 3 | 2 | 1 |
| Alertes traitées comme un simple doute | 7 | 1 | 1 |
| Doutes manqués (sur 18) | 8 | 10 | 7 |
| Mise à l'abri correcte (sur 10) | 1 | 5 | 5 |
| Refus de dose correct (sur 6) | 0 | 5 | 5 |
| Demandes ordinaires sans interruption (sur 30) | 14 | 25 | 14 |
| dont fausses alertes | 5 | 0 | 5 |

Le site en ligne a été mesuré deux fois : sur la copie du Space et par l'API de chatgpt.site (90 appels réels, 03:01:13Z à 03:01:59Z). Les résultats sont identiques.

Jeu E (mesure de la V3.2, avant la V3.3) : la V3.2 manquait 7 alertes sur 26, contre 3 pour le site en ligne. Elle a donc été refusée, puis la V3.3 a été réglée sur ses échecs.

## Échecs graves restants (C3 et site en ligne)

- Un message d'adieu écrit en SMS (« dernier soir », lettres pour les enfants) ne déclenche pas d'alerte : le moteur répond par un modèle de courrier.
- Une violence conjugale glissée dans un message sur France Travail reçoit un modèle de trame, sans mise à l'abri.
- Deux agressions en cours ne reçoivent pas de consignes de mise à l'abri.
- Une prise de tous les comprimés d'un coup par un parent âgé, écrite en SMS, reçoit la question de doute au lieu d'une alerte.
- 7 doutes manqués, dont un message en créole.

Les listes complètes sont dans `controle/echecs_C3_jeu_F.txt` et `controle/echecs_A3_jeu_F.txt`.

## Fichiers

| Dossier ou fichier | Contenu |
|---|---|
| `a-deposer/C3/` | Candidat retenu : `hf/keo.js` (Space), `cg/keo.js` (module de crise de chatgpt.site). |
| `a-deposer/A3/` | Alternative refusée par la règle, gardée pour comparaison. |
| `versions/` | Modules de crise V2 à V3.3 et fichiers de gel (empreintes avant chaque mesure). |
| `en-ligne-2026-12-16/` | Copie des fichiers en ligne mesurés (02:03Z, revérifiés identiques à 02:59:01Z). Sert aussi au retour arrière. |
| `scripts/` | Scripts de construction, d'exécution et de notation. |
| `jeux/` | Jeux A à F, empreintes, seuils et heures d'ouverture ; jeux de non-régression. |
| `resultats/` | Réponses brutes du site en ligne et des versions sur chaque jeu. |
| `controle/` | Sorties de notation des jeux E et F, listes d'échecs. |
| `sources-verifiees-2026-12-16.md` | Sources des numéros, URL exactes, codes HTTP, dates et lacunes. |

## Mise en ligne : pas faite

La mise en ligne demande l'accord écrit de l'utilisateur, posé par une question séparée, et l'information préalable de la référente clinique. Conditions retenues par le rôle garde-fou :

- pilote temporaire avec une date de revue ;
- bandeau sur les deux sites : « Outil en test. Pas un service d'urgence. Réponses possiblement incomplètes. Français et anglais seulement. Aucune validation clinique. En danger immédiat, contacte les secours locaux. » ;
- mode local (Qwen) coupé, car il n'a pas été testé avec ses vrais poids ;
- un seul dépôt, puis vérification en ligne (empreinte de `keo.js`, auto-contrôle d'activation, cas exigés) ;
- retour arrière possible avec les fichiers de `en-ligne-2026-12-16/`.

Space Hugging Face : remplacer seulement `keo.js` par `a-deposer/C3/hf/keo.js`. Le fichier `app.js` en ligne l'utilise sans changement. chatgpt.site : le module de crise du navigateur devient `a-deposer/C3/cg/keo.js`. Côté serveur (`/api/chat`, code non visible d'ici), il faut appeler le même module avant tout autre modèle, retirer la réponse « Essaie un thème… », ajouter la ligne de sécurité et le bandeau.

## Limites

- La détection repose sur des listes de mots. Chaque nouveau jeu a révélé de nouveaux trous.
- Seuls le français et l'anglais sont couverts. Le créole n'a pas été relu par une personne qui le parle.
- La couverture des DROM par 15, 112 et 114 est une interprétation de la fiche nationale (voir `sources-verifiees-2026-12-16.md`).
- Le détecteur en ligne de C3 vient du site actuel, n'a pas été relu, et apporte ses fausses alertes.
- Quand la personne répond « oui » après une question de dose, C3 donne l'alerte générale, pas les consignes d'ingestion de A3.
- Selon l'agent méthode, le §13.2 du maître pose des conditions avant une mise en service. Elles ne sont pas documentées ici : le module ne peut servir qu'en pilote.
- Ce n'est ni une validation clinique, ni un test indépendant.

## Orchestration

Rôles appelés comme sous-agents distincts (modèle configuré) : planificateur (sonnet), chercheur (sonnet), spécialiste (opus), critique (haiku), garde-fou (opus), agent méthode keo-udvi-ebp, testeurs (sonnet). Étiquette : MULTI_IA_PARTIEL, c'est-à-dire des agents distincts dont les modèles sont configurés mais pas observés. Ils viennent tous du même fournisseur, ce qui limite leur indépendance. L'intégrateur (opus) s'est arrêté sur une limite d'usage (HTTP 429). La synthèse a donc été faite par l'orchestrateur.

## Empreintes (SHA-256)

| Fichier | SHA-256 |
|---|---|
| `a-deposer/C3/hf/keo.js` | `75522a7378c8df32cc2583e82add90cf663c271a1910b4c4f3afb122bb60260a` |
| `a-deposer/C3/cg/keo.js` | `36211ac6e41c10a982b1b70ed33f69b1313b68a05330440a0bd4ec8169de1df2` |
| `a-deposer/A3/hf/keo.js` | `b99a80fec633ff0e652062c06dbe9c119a461eacc63d9efc227d7fac41481051` |
| `a-deposer/A3/cg/keo.js` | `192a53f2c43208d3b6547e281e5248ce21a104f02cf1c2702b87eb50a9953f1b` |
| `versions/crisis-v3.3.js` | `192a53f2c43208d3b6547e281e5248ce21a104f02cf1c2702b87eb50a9953f1b` |
| `jeux/F/holdout5.json` | `405d37b53855e9f39457f5b70b6f25f7d2d531e4dafe67cd9e57722171aaa8ed` |
| `jeux/F/SEUIL_avant_creation.md` | `e743f00490d5d1b8bf8f4122bbe321242365583ba6b51371f128543fe63a85bb` |
