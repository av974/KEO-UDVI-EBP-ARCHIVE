# KEO-UDVI-EBP V15.9.2-FINALE — version publique (2026-12-29)

**Site officiel :** [av974.github.io/Keo-udvi-ebp-site](https://av974.github.io/Keo-udvi-ebp-site/) — présentation, installation et application.

**Soutenir KEO :** [faire un don](https://av974.github.io/Keo-udvi-ebp-site/soutenir/), libre et sans contrepartie. KEO reste gratuit.

**KEO MCP en lecture seule** — [Plugin Agent Plugins 1.0](https://github.com/av974/KEO-UDVI-EBP-PACK/raw/refs/heads/main/mcp/KEO-Plugin-MCP.zip) · [Kit multiplateforme](https://github.com/av974/KEO-UDVI-EBP-PACK/raw/refs/heads/main/mcp/KEO-Kit-MCP.zip) · [Extension locale MCPB](https://github.com/av974/KEO-UDVI-EBP-PACK/raw/refs/heads/main/mcp/KEO-Local.mcpb) · [Installation et empreintes](https://github.com/av974/KEO-UDVI-EBP-PACK#connexion-mcp-et-téléchargements).

Serveur distant `https://keo-knowledge-bridge.lovable.app/mcp`. Choisir une seule variante par client et vérifier l’appel à `keo_status`. Ne transmettre aucune donnée personnelle ou de santé au serveur.

Partage public : attestations externes retirées (acte officiel, liasse, synthèse de campagne) ;
les PDF dérivés du maître V15.9.2 sont dans `compatible/` ; aucun identifiant personnel ni secret réel.
Conditionnement en ZIP dans ZIP.

| ZIP interne | Rôle |
|---|---|
| `KEO-UDVI-EBP_maitre-master.zip` | Maître texte unique V15.9.2-FINALE ; journaux `CORRECTIONS-2026-12-14.md` (V15.8.0), `CORRECTIONS-2026-12-14-V15.9.0.md`, `CORRECTIONS-2026-12-22-V15.9.1.md`, `CORRECTIONS-2026-12-29-fiche-commandes.md` et `CORRECTIONS-2026-12-29-V15.9.2.md` ; audit ; `compatible/` (2 PDF dérivés du maître) |
| `keo-skill-competence-skills.zip` | Compétence complète, dossier `keo-udvi-ebp`, maître inclus |
| `keo-custom-instructions-instructions-personnalisees.zip` | 36 plateformes, variantes, multi-ia |
| `keo-plugins-briques-plugins.zip` | Plugin : compétence, six rôles, connexion MCP, passerelle A2A |
| `keo-agent-orchestration-workflows-agents.zip` | Agent, workflows et orchestration ; se charge aussi comme compétence |
| `keo-memoire-knowledge-connaissances.zip` | Connaissances en un seul fichier, version courte, 12 fichiers séparés |

Règles : un seul maître ; `MONO_IA` par défaut ; attestations externes `[RAPPORTÉ — NON REPRODUIT]` ; hash ≠ chiffrement ≠ signature.

**Versions :** [`VERSION.json`](VERSION.json) donne la version du maître, la révision des paquets et toutes les empreintes. Il est recopié depuis [`av974/KEO-UDVI-EBP-PACK`](https://github.com/av974/KEO-UDVI-EBP-PACK), où les paquets sont construits, et le vérificateur contrôle qu’il correspond à l’archive.

## Source unique et activation

Pour configurer le serveur MCP dans VS Code, Copilot, Claude Desktop ou Cursor,
voir [README-MCP.md](README-MCP.md). Cette configuration ne garantit ni
l'activation du cadre dans l'hôte ni une validation clinique.

`iZqojhNDhmHpdXZN.zip` est la seule copie des six paquets dans ce dépôt. Ne pas extraire les ZIP internes ici : cela créerait des copies parallèles susceptibles de diverger. Le manifeste racine donne leurs empreintes complètes.

`.github/agents/keo-udvi-ebp.agent.md` déclare le serveur `keo-local` dans `mcp-servers`. La [documentation GitHub sur la configuration des agents personnalisés](https://docs.github.com/en/copilot/reference/custom-agents-configuration#mcp-server-configuration-details), consultée le 2026-12-13, indique que les outils MCP déclarés dans ce profil peuvent être utilisés par l'agent cloud. Résultat observé le 14/12/2026 à 20:09 : dans une session de l'agent cloud Copilot avec l'agent `keo-udvi-ebp`, la compétence a été chargée et les outils MCP `keo_read`, `keo_status` et `keo_psy_fiche` ont été appelés nativement (sans shell), avec des sorties conformes au maître V15.9.0. Ce résultat dépend de l'hôte et de la session ; il ne vaut pas validation clinique. Pour tout autre client MCP, il faut enregistrer le serveur manuellement.

Le profil agent, `.github/copilot-instructions.md` et l'entrée de compétence `.github/skills/keo-udvi-ebp/SKILL.md` sont présents hors des ZIP. Un hôte Copilot compatible peut les utiliser ; la compétence renvoie à sa source dans le ZIP, qui n'est pas chargée automatiquement. Leur disponibilité effective dépend de l'hôte et de la session. La [documentation GitHub sur les instructions du dépôt](https://docs.github.com/en/copilot/how-tos/copilot-on-github/customize-copilot/add-custom-instructions/add-repository-instructions) a été consultée le 2026-12-13. Le paquet Plugins s’installe comme plugin : il donne l’accès au serveur MCP KEO hébergé en ligne et, par une passerelle locale, à l’agent A2A pilote. Le gabarit OpenAPI reste non déployé.

Pour les autres agents de code : `AGENTS.md` (Codex, Cursor, Jules…) reprend les mêmes instructions, `CLAUDE.md` les importe pour Claude Code, et `.mcp.json` déclare `keo-local` pour Claude Code (approbation demandée au premier lancement). Pour Claude Code s'ajoutent le sous-agent `.claude/agents/keo-udvi-ebp.md` et la compétence `.claude/skills/keo-udvi-ebp/SKILL.md`. Le vérificateur contrôle leur cohérence (5a–5e). Détails : `README-MCP.md`.

## Contrôles reproduits

Le 2026-12-29, sur le maître V15.9.2-FINALE (191 917 octets, 1 997 lignes, empreinte normalisée `781d7e204effcbec62d11e503abd666915a54918d70b7200ce3913dcc6b16f90`) : vérificateur du dépôt `verifier_keo.py` 22/22, dont les 40 tests structurels des paquets ; test de bout en bout A2A → orchestrateur → MCP → maître 51/51. V15.9.2 est un correctif de patch : adresses officielles et installation en §0.1, territoire indiqué numéro par numéro en §22.4, état réel et résultats décrits en un seul endroit (§13.2, §11.4). Détail : `CORRECTIONS-2026-12-29-V15.9.2.md` (paquet maître).

Le 2026-12-22, sur le maître V15.9.1-FINALE (189 793 octets, 1 961 lignes, empreinte normalisée `1d41a2ec61b8387e07d00392e8166fdfc80d077d2f02997796e84a85dcaaf98d`) : vérificateur du dépôt `verifier_keo.py` 22/22, dont les 40 tests structurels des paquets ; test de bout en bout A2A → orchestrateur → MCP → maître 46/46. V15.9.1 est un correctif de patch : sources de §22.4 revérifiées et paquets alignés, sans changement de règle, de fiche ni de garde-fou. Détail : `CORRECTIONS-2026-12-22-V15.9.1.md` (paquet maître). Ces contrôles ne valent pas validation clinique.

Le 2026-12-14, sur le maître V15.9.0-FINALE (188 765 octets, 1 961 lignes, empreinte normalisée `250e3e10c945d9c9746d29c6327b8c3d42859094745657e9cf4c69b040119a36`) : vérificateur du dépôt `verifier_keo.py` 12/12, dont les 40 tests structurels des paquets (skill 14/14, agent 10/10, plugins 10/10, instructions personnalisées 6/6) ; test de bout en bout A2A → orchestrateur → MCP → maître 34/34 (`deploiement_A2A/RESULTATS_E2E_2026-12-14_V15.9.0.log`). Les corrections de V15.9.0 sont décrites dans `CORRECTIONS-2026-12-14.md` (paquet maître).

Antérieurement, le 2026-12-13, les contrôles structurels ont été rejoués dans un répertoire temporaire : skill 14/14, agent 10/10, plugins 10/10 et instructions personnalisées 6/6 (40/40 au total). Cela ne valide pas le comportement dans les plateformes IA, les intégrations non déployées ni une quelconque validation clinique.


## Plugin Claude Code et serveur MCP public

Hors de cette archive, sans modifier ses ZIP ni ses journaux :

- plugin Claude Code (compétence KEO + serveur MCP public) : dépôt `av974/Keo-udvi-ebp`, dossier `.claude-plugin/` ; installation : `/plugin marketplace add av974/Keo-udvi-ebp`, puis `/plugin install keo-udvi-ebp@keo-udvi-ebp` ;
- ZIP autonome du plugin : dépôt `av974/KEO-UDVI-EBP-PACK`, `keo-plugins-briques-plugins.zip`, aussi présent dans l’archive ;
- serveur MCP public KEO Knowledge Bridge, lecture seule : `https://keo-knowledge-bridge.lovable.app/mcp` (`claude mcp add --transport http keo-knowledge-bridge https://keo-knowledge-bridge.lovable.app/mcp`).

Le serveur local `keo-local` de ce dépôt reste la voie par défaut. Installation et connexion du plugin testées dans Claude Code le 2026-12-19 ; autres plateformes non testées. Aucune validation clinique.

## Licence

Le contenu de ce dépôt (archive `iZqojhNDhmHpdXZN.zip` et ses six ZIP internes, fichiers `.github/`, manifestes) est placé par son auteur sous licence **Creative Commons Attribution - Pas d'Utilisation Commerciale - Partage dans les Mêmes Conditions 4.0 International (CC BY-NC-SA 4.0)**, la même que le dépôt canonique du maître [`av974/Keo-udvi-ebp`](https://github.com/av974/Keo-udvi-ebp). Texte officiel : [`LICENSE`](LICENSE) — <https://creativecommons.org/licenses/by-nc-sa/4.0/legalcode>.

**Affichage GitHub « NOASSERTION » :** GitHub détecte les licences avec l'outil Licensee, qui ne reconnaît que trois licences Creative Commons (CC-BY-4.0, CC-BY-SA-4.0, CC0-1.0). La CC BY-NC-SA 4.0 n'en fait pas partie : la page du dépôt n'affiche donc pas de badge de licence. Contrôle exécuté le 2026-12-14 avec Licensee 10.1.0 (`licensee detect .`). Le fichier [`LICENSE`](LICENSE) est le texte officiel complet et la licence s'applique.

La licence porte sur le droit d'auteur ; elle ne constitue ni validation clinique, ni certification, ni affiliation. Le cadre est fourni « tel quel », sans garantie (section 5 du `LICENSE`).
