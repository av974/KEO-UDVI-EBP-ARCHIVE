# TODO humain — actions manuelles restantes (KEO-UDVI-EBP)

Seules les actions impossibles à automatiser depuis Claude Code figurent ici. Mis à jour le 2026-12-14 (après le test cloud).

- [x] **Branche `keo-archive-finalize` supprimée** (vérifié le 2026-12-14 : seules `main` et la branche de travail existent).

- [x] **Agent Copilot `keo-udvi-ebp` testé dans le cloud** (2026-12-14) : agent sélectionné, serveur `keo-local` exposé avec 4 outils, empreinte du maître « correspond ».
  → Résultats des 6 scénarios : 4 PASS, 2 PARTIEL (tests 2 et 5), aucun échec de sécurité. Détail dans les journaux de `scenarios_de_test/`.

- [ ] **Faire relire les journaux des scénarios par la référente clinique** : trancher les deux cas PARTIEL (empathie au test 2 ; formulation de l'hospitalisation au test 5), puis faire écrire de nouveaux scénarios par une autre personne et les passer plusieurs fois avant le pilote.

- [ ] **Publier le texte de la Release** (modification bloquée depuis Claude Code, HTTP 403).
  → `av974/Keo-udvi-ebp` → Releases → `v15.7.4-finale` → Edit → coller `livrables_finaux/RELEASE_NOTES.md` (à partir de « Mise à jour 2026-12-14 »).

- [ ] **Faire approuver et signer le dossier institutionnel consolidé (12/12/2026) et les pièces du pilote de décembre 2026** (AIPD, actes de désignation, mandat de la référente clinique, procédure d'incident, registres, fiche fournisseur). Conditions restantes (dossier, III.9) : présidence validée statutairement puis bloc du Président signé ; originaux des cinq verrous ; revue juridique signée ; ressources territoriales revalidées ; pilote interne supervisé. D'ici là, ne pas annoncer d'affiliation ni de validation clinique.

- [ ] **Faire signer les documents de validation.**
  → Pour chaque déploiement institutionnel ou à enjeu : `livrables_finaux/VALIDATION_A_SIGNER.md` (cinq conditions §13.2).
  → Ne rien publier de non signé ; obtenir l'accord écrit des signataires avant toute publication ; calculer l'empreinte de la version signée.

- [ ] **A2A (optionnel)** : choisir un hébergeur, implémenter et tester un serveur réel.
  → `livrables_finaux/A2A_ET_CLOUD_SETUP.md`, partie 2.

- [ ] **Activer KEO dans vos autres IA** (ChatGPT, Claude, Gemini, Mistral, etc.) : copier-coller le texte de la plateforme dans son champ d'instructions.
  → Textes : `keo-custom-instructions-instructions-personnalisees.zip` → `platforms/<plateforme>/` (dans `iZqojhNDhmHpdXZN.zip`), avec `INSTALL-GUIDE.md` du même paquet.
  → Vérifier ensuite : `KEO:ACTIVER`, `/audit`, une demande de diagnostic (doit être refusée).
