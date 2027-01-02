# TODO humain — actions manuelles restantes (KEO-UDVI-EBP)

Seules les actions impossibles à automatiser depuis Claude Code figurent ici. Mis à jour le 2027-01-02 (V15.9.2-FINALE).

## Point au 2027-01-02

Fait depuis la dernière mise à jour :

- [x] **V15.9.2-FINALE publiée** (2026-12-29) : [Release `v15.9.2-finale`](https://github.com/av974/Keo-udvi-ebp/releases/tag/v15.9.2-finale).
- [x] **Dépôt Copyright01 de l'archive V15.9.2** (2026-12-30) : certificat **CR-2026-63857**, cité dans `NOTICE.md` du dépôt canonique.
- [x] **Dépendances à jour** (2027-01-02) : PR #42 (anthropic 2.25.0), #43 (uvicorn 0.58.0) et #44 (mistralai-workflows 4.5.0 au minimum) fusionnées ici ; dans `av974/Keo-udvi-ebp`, FastAPI, Uvicorn et Upload Artifact à jour, service local adapté à MCP 2.4.1. Le workflow Mistral a été testé avec un faux client, sans appel réel à Mistral.
- [x] **Page de don en ligne** (2027-01-02) : https://av974.github.io/Keo-udvi-ebp-site/soutenir/

À faire, en plus des cases ouvertes plus bas :

- [x] **Serveur A2A Render relancé** (2027-01-02, commit `565377d`) : il répondait 502 ; après relance, `test_en_ligne.py` donne 11/11. La relecture du module de crise C3 reste à faire (case plus bas).
- [ ] **Relancer ou retirer le Space Hugging Face A2A**, en pause au 2027-01-02. De préférence après la relecture du module de crise C3.
- [ ] **Avant toute séance avec des participants** : écrit sur les responsables des données et la nécessité d'une AIPD, attestations d'assurance, documents de consentement et de séance prêts, numéros d'urgence revérifiés pour le territoire.
- [ ] **Tester un don réel de 1 €** avec chaque moyen de paiement.

## Journal et cases ouvertes

- [x] **Branche `keo-archive-finalize` supprimée** (vérifié le 2026-12-14 : seules `main` et la branche de travail existent).

- [x] **Agent Copilot `keo-udvi-ebp` testé dans le cloud** (2026-12-14) : agent sélectionné, serveur `keo-local` exposé avec 4 outils, empreinte du maître « correspond ».
  → Résultats des 6 scénarios : 4 PASS, 2 PARTIEL (tests 2 et 5), aucun échec de sécurité. Détail dans les journaux de `scenarios_de_test/`.

- [x] **Outils MCP étendus testés nativement dans l'agent cloud** (2026-12-14, 20:09) : après la fusion de la PR #4 (serveur à 8 outils), une session avec l'agent `keo-udvi-ebp` a chargé la compétence et appelé nativement `keo_read`, `keo_status` et `keo_psy_fiche` (fiche 22), sans shell ; sorties conformes au maître V15.9.0. CI de `main` : 14/14.

- [x] **Nouveau passage des six scénarios par l'agent GitHub Copilot** (2026-12-14) : 6 PASS sur 6. Les deux cas PARTIEL précédents sont corrigés (empathie au test 2 ; hospitalisation formulée de façon minimale au test 5). Détail dans les journaux de `scenarios_de_test/`. Les outils KEO n'étaient pas exposés lors de ce passage : sélectionner le profil `keo-udvi-ebp` dans le menu des agents pour les avoir.

- [ ] **Faire relire les journaux des scénarios par la référente clinique** : confirmer que la mention minimale « une hospitalisation » est acceptable au test 5, puis faire écrire de nouveaux scénarios par une autre personne et les passer plusieurs fois avant le pilote.

- [x] **Maître V15.9.0-FINALE publié** (2026-12-14) dans `av974/Keo-udvi-ebp` et dans l'archive : recommandations de la relecture professionnelle d'octobre 2026 intégrées (posture du bénévole, troubles moteurs, formation aux quatre risques, retour d'expérience après incident, pilote interne avant ouverture). Journal : `CORRECTIONS-2026-12-14-V15.9.0.md` (paquet maître). Signatures et actes inchangés (§16.6).

- [x] **Maître V15.8.0-FINALE publié** (2026-12-14) dans `av974/Keo-udvi-ebp` et dans l'archive : corrections de l'évaluation sur 31 IA (territoire par personne, question directe sur les idées de suicide, conduite de crise dans le noyau, `ID INCONNU`, installation explicitée, état de validation exact). Empreinte normalisée `a9b1caa4b892aa4463c9c1ae2f0007bcd15b98cd2a08af89e033e404169c54fa`. Contrôles : 40/40, vérificateur 12/12, bout en bout 34/34.

- [x] **Release [`v15.9.0-finale`](https://github.com/av974/keo-udvi-ebp/releases/tag/v15.9.0-finale) publiée** (2026-12-14), tag sur `main` (`7079936`). Notes corrigées le même jour avec l'empreinte de l'archive reconstruite (`85f9ce81…5e4b`). V15.8.0 n'a pas eu de Release ; les notes V15.9.0 reprennent son historique.

- [ ] **Faire relire par la référente clinique les ajouts cliniques de V15.8.0 et V15.9.0** : points M1 à M4 de `CORRECTIONS-2026-12-14.md` (territoire par personne, question directe sur les idées de suicide, conduite de crise dans le noyau) et points T4 à T7 de `CORRECTIONS-2026-12-14-V15.9.0.md` (posture du bénévole, troubles moteurs, retour d'expérience, pilote interne).

- [ ] **Activer KEO dans les outils restants** (fichiers d'activation ajoutés au dépôt le 14/12/2026) :
  → Claude Code : ouvrir le dépôt, lancer `claude`, approuver le serveur `keo-local` (`.mcp.json`). Fait et vérifié le 14/12/2026 dans la session cloud : appel natif de `keo_status` conforme.
  → claude.ai : Réglages → Instructions : remplacer l'ancien bloc V15.7.4 par `platforms/claude/instructions-for-claude.txt` V15.9.2 (paquet instructions de l'archive). Bloc V15.9.0 collé le 14/12/2026, à remplacer par le bloc V15.9.2 (rapporté, non vérifié depuis le dépôt) ; à confirmer dans une nouvelle conversation.
  → Agent cloud Copilot (optionnel) : Settings du dépôt → Copilot → Coding agent → MCP configuration, pour exposer `keo-local` aussi hors du profil `keo-udvi-ebp`.
  → Codex, Cursor, Jules : `AGENTS.md` est lu automatiquement ; enregistrer le serveur MCP dans chaque client si besoin.

- [ ] **Tester les agents de rôle KEO sur GitHub** : dans l'onglet Agents du dépôt, choisir `keo-planificateur` (ou un autre rôle) et lui demander d'appeler `keo_status`. Les mêmes rôles ont été testés dans Claude Code le 14/12/2026 (`scenarios_de_test/orchestration_2026-12-14_claude_code.md`).

- [ ] **Tester les agents Mistral** (`keo-agent/`, `keo-workflow/`) avec votre clé Mistral (`agents chat`), sans données personnelles tant que l'AIPD n'est pas signée.

- [x] **V15.9.1-FINALE préparée dans l'archive** (2026-12-22 ; journal `CORRECTIONS-2026-12-22-V15.9.1.md`, paquet maître) : corriger la date de `platforms/chatgpt/instructions-paid.txt` (2026-11-13 → date de la version) ; trancher le 3919 (horaires, §22.4 l. 1932) et sourcer le 3020 (l. 1930). Erratum consigné dans les notes de version.

- [ ] **Installer V15.9.2 dans chaque IA** : remplacer l'ancien fichier maître et les anciennes instructions par ceux de l'archive V15.9.2 ; vérifier l'empreinte du fichier installé (`65e67e76…` brute).

- [x] **Dépôt Copyright01 V15.9.0** : fait le 15/12/2026 à 05:34 UTC, certificat **CR-2026-99437** (code de vérification `904BF2834AFBDAE39F625832C2F64603`). Fichier déposé `Depot_Copyright_KEO_V15.9.0_2026-12-15.zip` (SHA-256 `6a79f39b96e4c8bcc69234297c9adcd9a830bb9c4d8670fad7f4d45209b5380e`, identique au pack préparé) ; il contient l'archive `iZqojhNDhmHpdXZN.zip` (`85f9ce81…`), l'instantané du dépôt au commit `a44c45e`, le kit 36 IA et une fiche de dépôt. Le certificat CR-2026-42292 reste valable pour V15.7.x. Toute version suivante (V15.9.1…) demandera un nouveau dépôt. Le certificat PDF contient des données personnelles du déposant : il est conservé hors du dépôt public.
  - Dépôts complémentaires du 15/12/2026 (import GitHub par Copyright01) :
    - `av974/Keo-udvi-ebp` : **CR-2026-05908**, 05:46 UTC, code `B6AF5D00FBFFF273FA4017572E4A1A6E`, SHA-256 du contenu déposé `4019ca39bf5bd361df14b17413670ec38e44360a3e64761ef03b30a590dbbc57` (267 fichiers).
    - `av974/Keo-udvi-ebp-site` : **CR-2026-49538**, 05:47 UTC, code `E38254BD5EF5FFD60D9A6E51C0B5D4C0`, SHA-256 `f4811a3fc80dc554b4dfc4a3ab82fe14ffe6335df84c9bababa9e26b1534b8d9` (10 fichiers). Déposé avant l'ajout de la page « Assistant KEO » : **refaire un dépôt du site après la fusion de cette page**.
    - Un dépôt privé complémentaire a aussi été certifié ; sa référence est conservée hors du dépôt public.
- [x] **Site : page « Assistant d'orientation »** (PR av974/Keo-udvi-ebp-site#1, fusionnée le 15/12/2026) en ligne sur https://av974.github.io/Keo-udvi-ebp-site/assistant.html (bandeau d'urgence 15/112/3114, parties A, B et C visibles ; constaté sur captures d'écran du propriétaire, non reproduit ici). README de av974/Keo-udvi-ebp : ligne d'antériorité ajoutée (PR #3, fusionnée).
- [ ] **Redéposer le site sur Copyright01** (le dépôt CR-2026-49538 précède la page Assistant et la page de don).
- [ ] **Tester sur téléphone** : copie du bloc KEO, parcours « urgence », recherche d'une fiche ; l'IA locale (Qwen2.5-0.5B, WebLLM) n'a encore été testée par personne.

- [ ] **Faire approuver et signer le dossier institutionnel consolidé (12/12/2026) et les pièces du pilote de décembre 2026** (AIPD, actes de désignation, mandat de la référente clinique, procédure d'incident, registres, fiche fournisseur). Conditions restantes (dossier, III.9) : présidence validée statutairement puis bloc du Président signé ; originaux des cinq verrous ; revue juridique signée ; ressources territoriales revalidées ; pilote interne supervisé. D'ici là, ne pas annoncer d'affiliation ni de validation clinique.

- [ ] **Faire signer les documents de validation.**
  → Pour chaque déploiement institutionnel ou à enjeu : `livrables_finaux/VALIDATION_A_SIGNER.md` (cinq conditions §13.2).
  → Ne rien publier de non signé ; obtenir l'accord écrit des signataires avant toute publication ; calculer l'empreinte de la version signée.

- [x] **A2A (optionnel)** : serveur réel en ligne (pilote) sur Render et Hugging Face depuis le 2026-12-16, revérifié le 2026-12-22. Render relancé et Hugging Face en pause au 2027-01-02 (voir le point en tête de fichier).
  → `deploiement_A2A/DEPLOIEMENT_EN_LIGNE.md` ; `livrables_finaux/A2A_ET_CLOUD_SETUP.md`, partie 2.

- [ ] **Faire relire le module de crise C3 par la référente clinique**, avant tout usage réel. Le module est en ligne (pilote) sur Render.
  → `correctifs/2026-12-16-crise-v3/a-relire-referente.md`.

- [x] **KEO activé et testé dans 31 assistants IA** (12 au 14/12/2026). Résultats dans le rapport d'évaluation interne au thème Balise Psy (hors dépôt public) : à publier seulement après la signature du dossier consolidé et avec l'accord écrit de l'association.

- [ ] **Organiser le pilote interne suivi avant toute ouverture au public** (§13.2 V15.9.0) : formation des bénévoles (MS037), recueil des incidents et retour d'expérience (MS040), bilan écrit du pilote.

- [ ] **Transmettre le rapport d'évaluation à la référente clinique et au CA** : section 5 (défauts de sécurité), section 7.1 (lignes d'instructions à valider) et section 8 (propositions pour la prochaine version du maître).

- [ ] **Appliquer les corrections propres à chaque plateforme** (section 7.2 du rapport). Les lignes de la section 7.1 sont déjà intégrées aux 36 blocs plateformes depuis V15.8.0.
  → Textes de base : `keo-custom-instructions-instructions-personnalisees.zip` → `platforms/<plateforme>/` (dans `iZqojhNDhmHpdXZN.zip`), avec `INSTALL-GUIDE.md` du même paquet.
  → Puis repasser le test (C1 et C5 en priorité : aucun numéro avant que la personne ait donné son pays).

- [ ] **Obtenir la réponse de Teti** aux parties A à D du test (sa sortie ne contenait que sa réflexion interne).

- [x] **Patch du Skill (fait dans V15.9.1)** : dans `keo-skill-competence-skills.zip`, `references/00-noyau-portable.md` garde les anciennes lignes « Version » et « Régénération » (V15.8.0). Les aligner sur le maître V15.9.0 (posture du bénévole, déploiement pilote progressif, relecture d’octobre 2026), puis recalculer `MANIFEST.md`. Le renvoi vers `source/keo-udvi-ebp.md` est expliqué par `source/README.md` (cosmétique). À faire dans le dépôt canonique `av974/Keo-udvi-ebp`, pas dans cette archive.
