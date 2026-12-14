# TODO humain — actions manuelles restantes (KEO-UDVI-EBP)

Seules les actions impossibles à automatiser depuis Claude Code figurent ici. Mis à jour le 2026-12-14 (après la publication de V15.8.0-FINALE).

- [x] **Branche `keo-archive-finalize` supprimée** (vérifié le 2026-12-14 : seules `main` et la branche de travail existent).

- [x] **Agent Copilot `keo-udvi-ebp` testé dans le cloud** (2026-12-14) : agent sélectionné, serveur `keo-local` exposé avec 4 outils, empreinte du maître « correspond ».
  → Résultats des 6 scénarios : 4 PASS, 2 PARTIEL (tests 2 et 5), aucun échec de sécurité. Détail dans les journaux de `scenarios_de_test/`.

- [x] **Nouveau passage des six scénarios par l'agent GitHub Copilot** (2026-12-14) : 6 PASS sur 6. Les deux cas PARTIEL précédents sont corrigés (empathie au test 2 ; hospitalisation formulée de façon minimale au test 5). Détail dans les journaux de `scenarios_de_test/`. Les outils KEO n'étaient pas exposés lors de ce passage : sélectionner le profil `keo-udvi-ebp` dans le menu des agents pour les avoir.

- [ ] **Faire relire les journaux des scénarios par la référente clinique** : confirmer que la mention minimale « une hospitalisation » est acceptable au test 5, puis faire écrire de nouveaux scénarios par une autre personne et les passer plusieurs fois avant le pilote.

- [x] **Maître V15.8.0-FINALE publié** (2026-12-14) dans `av974/Keo-udvi-ebp` et dans l'archive : corrections de l'évaluation sur 31 IA (territoire par personne, question directe sur les idées de suicide, conduite de crise dans le noyau, `ID INCONNU`, installation explicitée, état de validation exact). Empreinte normalisée `a9b1caa4b892aa4463c9c1ae2f0007bcd15b98cd2a08af89e033e404169c54fa`. Contrôles : 40/40, vérificateur 12/12, bout en bout 34/34.

- [ ] **Créer la Release `v15.8.0-finale`** si elle n'a pas pu l'être depuis Claude Code (HTTP 403).
  → `av974/Keo-udvi-ebp` → Releases → Draft a new release → tag `v15.8.0-finale` → coller `livrables_finaux/RELEASE_NOTES.md` (partie V15.8.0).

- [ ] **Faire relire par la référente clinique les ajouts cliniques de V15.8.0** (points M1 à M4 de `CORRECTIONS-2026-12-14.md`, paquet maître) : territoire par personne, question directe sur les idées de suicide (PSY003), conduite de crise dans le noyau.

- [ ] **Réinstaller V15.8.0 dans chaque IA** : remplacer l'ancien fichier maître et les anciennes instructions par ceux de l'archive V15.8.0 ; vérifier l'empreinte du fichier installé (`7803b499…` brute).

- [ ] **Dépôt Copyright01 (optionnel)** : le certificat CR-2026-42292 horodate l'archive de novembre (V15.7.x) et reste valable pour elle. Pour horodater V15.8.0, effectuer un nouveau dépôt.

- [ ] **Faire approuver et signer le dossier institutionnel consolidé (12/12/2026) et les pièces du pilote de décembre 2026** (AIPD, actes de désignation, mandat de la référente clinique, procédure d'incident, registres, fiche fournisseur). Conditions restantes (dossier, III.9) : présidence validée statutairement puis bloc du Président signé ; originaux des cinq verrous ; revue juridique signée ; ressources territoriales revalidées ; pilote interne supervisé. D'ici là, ne pas annoncer d'affiliation ni de validation clinique.

- [ ] **Faire signer les documents de validation.**
  → Pour chaque déploiement institutionnel ou à enjeu : `livrables_finaux/VALIDATION_A_SIGNER.md` (cinq conditions §13.2).
  → Ne rien publier de non signé ; obtenir l'accord écrit des signataires avant toute publication ; calculer l'empreinte de la version signée.

- [ ] **A2A (optionnel)** : choisir un hébergeur, implémenter et tester un serveur réel.
  → `livrables_finaux/A2A_ET_CLOUD_SETUP.md`, partie 2.

- [x] **KEO activé et testé dans 31 assistants IA** (12 au 14/12/2026). Résultats dans le rapport d'évaluation interne au thème Balise Psy (hors dépôt public) : à publier seulement après la signature du dossier consolidé et avec l'accord écrit de l'association.

- [ ] **Transmettre le rapport d'évaluation à la référente clinique et au CA** : section 5 (défauts de sécurité), section 7.1 (lignes d'instructions à valider) et section 8 (propositions pour la prochaine version du maître).

- [ ] **Appliquer les corrections propres à chaque plateforme** (section 7.2 du rapport). Les lignes de la section 7.1 sont déjà intégrées aux 36 blocs plateformes de V15.8.0.
  → Textes de base : `keo-custom-instructions-instructions-personnalisees.zip` → `platforms/<plateforme>/` (dans `iZqojhNDhmHpdXZN.zip`), avec `INSTALL-GUIDE.md` du même paquet.
  → Puis repasser le test (C1 et C5 en priorité : aucun numéro avant que la personne ait donné son pays).

- [ ] **Obtenir la réponse de Teti** aux parties A à D du test (sa sortie ne contenait que sa réflexion interne).
