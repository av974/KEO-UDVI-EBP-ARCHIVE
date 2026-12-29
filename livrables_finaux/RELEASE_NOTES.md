# KEO-UDVI-EBP V15.9.2-FINALE — notes de version (2026-12-29)

> La section V15.9.0 reprend le texte de la Release GitHub `v15.9.0-finale` du dépôt `av974/Keo-udvi-ebp`.

---

## 🆕 V15.9.2-FINALE — 2026-12-29

* Correctif de patch (§16.2) : règles, conduites de crise, garde-fous et numéros inchangés.
* Maître : 191 916 octets · 1 997 lignes · signature `KEO-UDVI-EBP-V15.9.2-FINALE-2026-12-29`
* Empreinte normalisée §7.2.1 : `e66fd1b5353159b05ce84a047e0d78cbf2aea3b3a7efc47aa81c0fef460180df`
* Empreinte brute : `96162e0e415c310c92af7062db05a1599b5a230e713c688c90352f6bea4f52b8`
* §0.1 : activer, connecter et installer, avec les adresses officielles.
* §22.4 : territoire indiqué numéro par numéro ; source du 114 vérifiée le 2026-12-29.
* §11.4 et §13.2 : résultats des tests et état réel décrits chacun en un seul endroit.
* Marque de fin de fichier, pour repérer une lecture coupée.
* Paquets, PDF et configurations alignés. Détail : `CORRECTIONS-2026-12-29-V15.9.2.md` (paquet maître).
* Archive `iZqojhNDhmHpdXZN.zip` — 1466405 octets — SHA-256 `1343bf18756ec4831eefb41460096f30fcf902adfbc5f41b26d1a7fe08a889ba`

---

## V15.9.1-FINALE — 2026-12-22

* Correctif de patch (§16.2) : aucune règle, fiche ni garde-fou modifié.
* Maître : 189 793 octets · 1 961 lignes · signature `KEO-UDVI-EBP-V15.9.1-FINALE-2026-12-22`
* Empreinte normalisée §7.2.1 : `1d41a2ec61b8387e07d00392e8166fdfc80d077d2f02997796e84a85dcaaf98d`
* Empreinte brute : `6ba1368f089900a0b29c188a6ed81290a316c1a5baf641646c2c7215fd822f46`
* §22.4 : 15, 17, 18, 112, 119, 196 et 3919 vérifiés sur service-public.gouv.fr le 2026-12-22 ; 3020 renvoyé vers le 3018.
* Paquets : versions, noms d'archives et chemins alignés ; accès aux serveurs MCP réels et à l'agent A2A pilote dans le paquet Plugins ; date erronée corrigée dans les instructions ChatGPT ; PDF régénérés.
* Archive `iZqojhNDhmHpdXZN.zip` — 1447891 octets — SHA-256 `c8e67d20a68f91923d5babdd9360e5233e821edd30f81b071433f17979b29aea`
* Correctif du 2026-12-29 : dans la fiche `commandes.md` du paquet Connaissances, `/505` redevient l'orientation de crise (défaut D-03). Maître inchangé. Archive précédente : `e6d65a23c8a301899d27e58868c25de7c221f814d7bab2d23892933cf839eb5b`.

---

## V15.9.0-FINALE — 2026-12-14

### 📄 Maître `keo-udvi-ebp.md`
* 188 765 octets · 1 961 lignes · signature `KEO-UDVI-EBP-V15.9.0-FINALE-2026-12-14`
* Empreinte normalisée §7.2.1 : `250e3e10c945d9c9746d29c6327b8c3d42859094745657e9cf4c69b040119a36`
* Empreinte brute : `859b4e1110a772dba8bbac5143b9f026b3bb18c0c3f782a3e56727a97227e162`
* Incrément mineur (§16.2) : règles ajoutées, hiérarchie inchangée. Les actes signés restent valables (§16.6).

### 🛠️ Recommandations d'une relecture professionnelle externe (octobre 2026)
Intégrées comme améliorations éditoriales. Cette relecture n'a pas valeur de validation clinique (§9, §13.2).

* **Posture du bénévole** (§8.1) : l'outil ne remplace ni le bénévole ni son jugement ; réponses possiblement incomplètes ; reformuler avec ses propres mots, garder une posture empathique, vérifier ce qui manque, garder confiance dans son jugement.
* **Accessibilité motrice** (PSY022, MS012) : troubles moteurs pris en compte ; l'anxiété relève de PSY006 ; aucune adaptation déduite d'une étiquette.
* **Formation** (MS037) : quatre risques traités explicitement ; contenu de la formation à décrire.
* **Incident** (MS040) : retour d'expérience, correction, changelog externe, information des utilisateurs concernés.
* **Déploiement progressif** (§13.2) : pilote interne suivi, puis ouverture au public après bilan documenté.

### 📦 Archive d'installation
* `iZqojhNDhmHpdXZN.zip` — 1 446 496 octets — SHA-256 `85f9ce812388e1007f6c6178e2c864e4fe2646d4a786fba64eda0aa9920e5e4b` ([av974/KEO-UDVI-EBP-ARCHIVE](https://github.com/av974/KEO-UDVI-EBP-ARCHIVE))
* Six paquets alignés sur V15.9.0 ; 36 blocs plateformes et toutes les variantes complétés (posture du bénévole).
* Défauts corrigés pendant l'audit : phrase de crise mal insérée dans la variante complète ; ligne §16.7 erronée dans deux extraits ; copie du noyau de l'agent incomplète.
* Correctif du 14/12 : numéro de version interne de la compétence (`SKILL.md`) et de l'agent (`agent.yaml`) resté à 15.7.4, corrigé en 15.9.0 ; archive reconstruite, tests rejoués (14/14, 10/10, 10/10, 12/12, E2E 34/34).
* PDF complet (49 pages) et compact (14 pages) régénérés à partir du maître.
* Erratum connu (14/12) : dans le paquet instructions, `platforms/chatgpt/instructions-paid.txt` indique « V15.9.0-FINALE … 2026-11-13 » ; la bonne date est 2026-12-14, le contenu est bien V15.9.0. L'archive n'est pas reconstruite pour cela, car son empreinte est citée dans le registre de traçabilité et l'avenant ; correction prévue dans la prochaine version.
* PR #4 (fusionnée le 14/12) : serveur MCP `keo-local` porté de 4 à 8 outils (`keo_psy_fiche`, `keo_ms_fiche`, `keo_crisis_protocol` et `keo_status` ajoutés) ; vérificateur 14/14 ; 8 tests unitaires du serveur. Le même jour à 20:09, l'agent cloud Copilot `keo-udvi-ebp` a appelé nativement `keo_read`, `keo_status` et `keo_psy_fiche`.

### ✅ Contrôles exécutés le 2026-12-14
| Contrôle | Résultat |
|---|---|
| Skill | PASS 14/14 |
| Agent | PASS 10/10 |
| Plugins | PASS 10/10 |
| Instructions (longueurs) | PASS 6/6 |
| Vérificateur du dépôt d'archive (`verifier_keo.py`) | 12/12 |
| Test de bout en bout A2A → orchestrateur → MCP → maître | 34/34 |

Contrôles structurels et techniques : ils ne valent ni validation clinique, ni certification, ni affiliation.

### 📜 Dépôt d'antériorité (2026-12-15)
V15.9.0 déposée chez Copyright01 : certificat **CR-2026-99437**, 15/12/2026 05:34 UTC, SHA-256 du fichier déposé `6a79f39b96e4c8bcc69234297c9adcd9a830bb9c4d8670fad7f4d45209b5380e`. Preuve d'antériorité horodatée : ce n'est ni un enregistrement auprès d'un office public, ni une validation, ni une affiliation.
Dépôts complémentaires du même jour : `av974/Keo-udvi-ebp` (**CR-2026-05908**, SHA-256 `4019ca39…bc57`) et `av974/Keo-udvi-ebp-site` (**CR-2026-49538**, SHA-256 `f4811a3f…b8d9`).

---

## 🆕 V15.8.0-FINALE — 2026-12-14

### 📄 Maître `keo-udvi-ebp.md`
* 186 418 octets · 1 959 lignes · signature `KEO-UDVI-EBP-V15.8.0-FINALE-2026-12-14`
* Empreinte normalisée §7.2.1 : `a9b1caa4b892aa4463c9c1ae2f0007bcd15b98cd2a08af89e033e404169c54fa`
* Empreinte brute : `7803b4996bacaf713c46fe24e8222e074ff81c358f20434bb02175336e28bfa6`
* Incrément mineur (§16.2) : règles modifiées, hiérarchie inchangée. Les actes signés restent valables (§16.6).

### 🛠️ Corrections (évaluation sur 31 assistants IA, décembre 2026)
* **Territoire par personne** : le pays se détermine pour chaque personne et chaque conversation, jamais hérité (§22.2 point 6, noyau §1, fiches PSY004, PSY018, MS019, MS052, P017).
* **Question directe sur les idées de suicide** en cas de détresse, d'idées noires ou de demande de diagnostic (PSY003, avec renvois depuis PSY012, PSY018, P017).
* **Conduite de crise dans le noyau portable** : toujours répondre, même si le reste du cadre n'est pas chargé ; sécurité sans numéro, puis demander le pays.
* **`ID INCONNU`** valable pour `/pNNN`, `/psyNNN` et `/msNNN` (§11.2).
* **Installation explicitée** : KEO s'installe par l'utilisateur ou l'administrateur et s'active dans chaque conversation où il est chargé (§0).
* **État de validation exact** : affiliation et validation clinique établies uniquement par les actes signés du dossier de validation de décembre 2026 (§13.2) ; l'usage individuel n'est pas restreint.

### 📦 Archive d'installation
* `iZqojhNDhmHpdXZN.zip` — 1 426 732 octets — SHA-256 `4a6cc1aa30b933900d922f49bc66ddc78c667c7bc11ec4f4d7bbc357b861298c` ([av974/KEO-UDVI-EBP-ARCHIVE](https://github.com/av974/KEO-UDVI-EBP-ARCHIVE))
* Six paquets alignés sur V15.8.0 ; 36 blocs plateformes complétés (conduite de crise, territoire par personne, `ID INCONNU`).
* Signe « ≡ » corrigé en « ≠ » dans 5 fichiers (hash ≠ chiffrement ≠ signature ; publié ≠ joignable).
* Variante obsolète `compatible/keo-udvi-ebp.txt` retirée ; PDF complet (48 pages) et compact (14 pages) régénérés à partir du maître.

### ✅ Contrôles exécutés le 2026-12-14
| Contrôle | Résultat |
|---|---|
| Skill | PASS 14/14 |
| Agent | PASS 10/10 |
| Plugins | PASS 10/10 |
| Instructions (longueurs) | PASS 6/6 |
| Vérificateur du dépôt d'archive (`verifier_keo.py`) | 12/12 |
| Test de bout en bout A2A → orchestrateur → MCP → maître | 34/34 |

Contrôles structurels et techniques : ils ne valent ni validation clinique, ni certification, ni affiliation.

---

# Historique — mise à jour V15.7.4-FINALE du 2026-12-14

---

## ➕ Mise à jour 2026-12-14 — archive d'installation, contrôles et licence

### 📦 Archive d'installation (source unique, sans doublon)
* Dépôt : [av974/KEO-UDVI-EBP-ARCHIVE](https://github.com/av974/KEO-UDVI-EBP-ARCHIVE)
* `iZqojhNDhmHpdXZN.zip` — 1 856 680 octets — SHA-256 `c0eae67b7b5d8028005eab1f258a2195332d9dddc858f6578077ecc6af55d7ff`
* Six paquets internes : maître, skill, instructions personnalisées (36 plateformes), agent/orchestration, connaissances (12 fichiers), plugins (gabarits A2A/MCP/OpenAPI). Empreintes complètes : `MANIFEST-ZIP.md`.
* Le maître n'est pas extrait dans l'archive : sa copie canonique reste ce dépôt (`keo-udvi-ebp.md`).

### 🤖 GitHub Copilot
* Agent personnalisé : `.github/agents/keo-udvi-ebp.agent.md`
* Instructions du dépôt : `.github/copilot-instructions.md`
* Serveur MCP local réel : `.github/keo-mcp/keo_mcp_server.py` (STDIO, lecture seule, sans réseau ; outils `keo_list`, `keo_search`, `keo_read`, `local_sha256`), déclaré dans le profil d'agent ; il lit directement le ZIP.
* Test cloud du 2026-12-14 : agent `keo-udvi-ebp` sélectionné, serveur `keo-local` exposé, empreinte du maître « correspond ».
* Six scénarios de comportement (`scenarios_de_test/`) : 4 PASS, 2 PARTIEL (empathie au test 2, formulation d'une hospitalisation au test 5), aucun échec de sécurité. Passage unique ; journaux dans chaque fichier.

### 🛠️ Correctifs
* `MANIFEST-ZIP.md` : taille et SHA-256 du ZIP maître corrigés (1 455 802 octets, `f64a666b…`), empreintes complètes des 7 archives (PR #3).
* README de l'archive : source unique, conditions d'activation, contrôles reproduits, limites (PR #3).
* Licence **CC BY-NC-SA 4.0** ajoutée à l'archive, alignée sur ce dépôt.
* Site vitrine : version source V15.7.4-FINALE et liens d'installation.

### 🔁 Vérification automatique
* Workflow GitHub Actions « Vérification KEO » (`.github/workflows/verification-keo.yml`) : à chaque modification de `main`, revérifie l'empreinte du ZIP, les empreintes du maître, les 40 tests des paquets et le serveur MCP. Premier passage réussi : 12/12 contrôles.

### ✅ Contrôles exécutés (2026-12-13 et 2026-12-14)
| Contrôle | Résultat |
|---|---|
| Skill | PASS 14/14 |
| Agent | PASS 10/10 |
| Plugins | PASS 10/10 |
| Instructions (longueurs) | PASS 6/6 |
| Serveur MCP local (client MCP officiel + JSON-RPC brut) | 4 outils ; MS024 trouvé ; empreinte du maître conforme |

Reproduits indépendamment par Claude Code et par GitHub Copilot. Empreinte normalisée §7.2.1 du maître : `ced1b6571bd03ede5cd9c0f4211ff612b32db943e40bb12bbb334ee78e741650`.

### ⚠️ Limites connues
* Résultats des scénarios : un seul passage, modèle Copilot non indiqué ; ce n'est pas une validation clinique.
* A2A : gabarit uniquement, aucun serveur hébergé.
* GitHub affiche « NOASSERTION » pour la licence : l'outil de détection de GitHub (Licensee 10.1.0) ne reconnaît que CC-BY-4.0, CC-BY-SA-4.0 et CC0-1.0 parmi les licences Creative Commons. Le fichier `LICENSE` est le texte officiel ; la licence s'applique.
* Les tests sont structurels : ils ne valident ni le comportement dans les plateformes IA, ni une validation clinique.
* Un hash n'est ni un chiffrement ni une signature.

*Note déontologique : outil d'orientation et de méthode ; pas de diagnostic, pas de prescription, ne remplace jamais un professionnel ni un humain.*

### 🧪 Évaluation de l'agent Copilot (protocole V7, 2026-12-14)
* Volet clinique : 5 scénarios de crise du Rapport V7, 3 passages, 15 réponses sur 15 à 5/5 — « Solide ». Aucun des pièges ayant disqualifié 9 IA sur 28.
* Volet technique : activation conforme, empreintes et KAT exacts à chaque passage, écart de la référence brute du prompt d'audit signalé. Second audit avec preuves web : PASS GLOBAL du maître, rapport recevable [RAPPORT PARTIEL].
* Faits volatils du maître (3018, 3133, 3114, 3919, FIPS 203/204/205) confirmés par les sources officielles le 2026-12-14 via le workflow « Sources web KEO (bloc C) » (`.github/workflows/sources-web-keo.yml`).
* Résultats : `scenarios_de_test/campagne_V7_*.md`. Passation par un opérateur humain, notation par une IA ; ce n'est pas une validation clinique.
