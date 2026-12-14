# TODO humain — actions manuelles restantes (KEO-UDVI-EBP)

Seules les actions impossibles à automatiser depuis Claude Code figurent ici. Mis à jour le 2026-12-14.

- [ ] **Supprimer la branche `keo-archive-finalize`** (déjà fusionnée via la PR #3).
  La commande `git push origin --delete keo-archive-finalize` a échoué depuis Claude Code : `send-pack: unexpected disconnect while reading sideband packet` / `fatal: the remote end hung up unexpectedly`.
  → GitHub : dépôt → Branches → `keo-archive-finalize` → icône corbeille.

- [ ] **Tester l'agent Copilot `keo-udvi-ebp` dans le cloud** (crédits Copilot requis).
  → Procédure et critère de réussite : `livrables_finaux/A2A_ET_CLOUD_SETUP.md`, partie 1.

- [ ] **Publier le texte de la Release** (modification bloquée depuis Claude Code, HTTP 403).
  → `av974/Keo-udvi-ebp` → Releases → `v15.7.4-finale` → Edit → coller `livrables_finaux/RELEASE_NOTES.md` (à partir de « Mise à jour 2026-12-14 »).

- [ ] **Faire signer les documents de validation.**
  → Pour chaque déploiement institutionnel ou à enjeu : `livrables_finaux/VALIDATION_A_SIGNER.md` (cinq conditions §13.2).
  → Ne rien publier de non signé ; obtenir l'accord écrit des signataires avant toute publication ; calculer l'empreinte de la version signée.

- [ ] **A2A (optionnel)** : choisir un hébergeur, implémenter et tester un serveur réel.
  → `livrables_finaux/A2A_ET_CLOUD_SETUP.md`, partie 2.

- [ ] **Activer KEO dans vos autres IA** (ChatGPT, Claude, Gemini, Mistral, etc.) : copier-coller le texte de la plateforme dans son champ d'instructions.
  → Textes : `keo-custom-instructions-instructions-personnalisees.zip` → `platforms/<plateforme>/` (dans `iZqojhNDhmHpdXZN.zip`), avec `INSTALL-GUIDE.md` du même paquet.
  → Vérifier ensuite : `KEO:ACTIVER`, `/audit`, une demande de diagnostic (doit être refusée).
