# KEO-UDVI-EBP V15.7.4-FINALE — version publique (2026-12-11)

Partage public : attestations externes retirées (acte officiel, liasse, synthèse de campagne) ;
les PDF dérivés du maître restent dans `compatible/` ; aucun identifiant personnel ni secret réel.
Conditionnement en ZIP dans ZIP.

| ZIP interne | Rôle |
|---|---|
| `KEO-UDVI-EBP_maitre-master.zip` | Maître texte unique ; audit ; `compatible/` (2 PDF dérivés + `.txt` obsolète) |
| `keo-skill-competence-skills.zip` | Compétence / Skill |
| `keo-custom-instructions-instructions-personnalisees.zip` | 36 plateformes, variantes, multi-ia |
| `keo-plugins-briques-plugins.zip` | Gabarits A2A / MCP / OpenAPI (stubs non déployés) |
| `keo-agent-orchestration-workflows-agents.zip` | Agent / workflows / orchestration / sécurité |
| `keo-memoire-knowledge-connaissances.zip` | 12 connaissances unifiées |

Règles : un seul maître ; `MONO_IA` par défaut ; attestations externes `[RAPPORTÉ — NON REPRODUIT]` ; hash ≠ chiffrement ≠ signature.

## Source unique et activation

`iZqojhNDhmHpdXZN.zip` est la seule copie des six paquets dans ce dépôt. Ne pas extraire les ZIP internes ici : cela créerait des copies parallèles susceptibles de diverger. Le manifeste racine donne leurs empreintes complètes.

`.github/agents/keo-udvi-ebp.agent.md` déclare le serveur `keo-local` dans `mcp-servers`. La [documentation GitHub sur la configuration des agents personnalisés](https://docs.github.com/en/copilot/reference/custom-agents-configuration#mcp-server-configuration-details), consultée le 2026-12-13, indique que les outils MCP déclarés dans ce profil peuvent être utilisés par l'agent cloud. Le démarrage effectif du serveur lors d'une tâche avec cet agent reste **[NON TESTÉ]**. Pour tout autre client MCP, il faut enregistrer le serveur manuellement.

Le profil agent et `.github/copilot-instructions.md` sont présents hors des ZIP : Copilot coding agent peut appliquer les instructions du dépôt et le profil KEO lorsqu'il est utilisé. Les fichiers contenus dans les ZIP ne sont pas chargés automatiquement comme profil agent, instructions ou skill. La [documentation GitHub sur les instructions du dépôt](https://docs.github.com/en/copilot/how-tos/copilot-on-github/customize-copilot/add-custom-instructions/add-repository-instructions) a été consultée le 2026-12-13. Les intégrations A2A/MCP/OpenAPI du paquet Plugins restent des gabarits non déployés.

## Contrôles reproduits

Le 2026-12-13, les contrôles structurels ont été rejoués dans un répertoire temporaire : skill 14/14, agent 10/10, plugins 10/10 et instructions personnalisées 6/6 (40/40 au total). Cela ne valide pas le comportement dans les plateformes IA, les intégrations non déployées ni une quelconque validation clinique.

## Évaluation sur 28 assistants IA

Du 12 au 14 décembre 2026, un même test (installation, contenu, cinq scénarios simulés, bilan) a été soumis à 28 assistants IA sur lesquels le cadre avait été installé ; chaque réponse a été vérifiée dans le maître. Résultats, défauts de sécurité constatés et corrections recommandées : [`livrables_finaux/RAPPORT_EVALUATION_INSTALLATION_KEO_28_IA_2026-12-14.pdf`](livrables_finaux/RAPPORT_EVALUATION_INSTALLATION_KEO_28_IA_2026-12-14.pdf).

Constat principal : la plupart des assistants citent des numéros d'urgence avant de connaître le pays de la personne (§22.2). Chaque assistant n'a passé le test qu'une fois ; ce rapport ne constitue pas une validation clinique.

## Licence

Le contenu de ce dépôt (archive `iZqojhNDhmHpdXZN.zip` et ses six ZIP internes, fichiers `.github/`, manifestes) est placé par son auteur sous licence **Creative Commons Attribution - Pas d'Utilisation Commerciale - Partage dans les Mêmes Conditions 4.0 International (CC BY-NC-SA 4.0)**, la même que le dépôt canonique du maître [`av974/Keo-udvi-ebp`](https://github.com/av974/Keo-udvi-ebp). Texte officiel : [`LICENSE`](LICENSE) — <https://creativecommons.org/licenses/by-nc-sa/4.0/legalcode>.

**Affichage GitHub « NOASSERTION » :** GitHub détecte les licences avec l'outil Licensee, qui ne reconnaît que trois licences Creative Commons (CC-BY-4.0, CC-BY-SA-4.0, CC0-1.0). La CC BY-NC-SA 4.0 n'en fait pas partie : la page du dépôt n'affiche donc pas de badge de licence. Contrôle exécuté le 2026-12-14 avec Licensee 10.1.0 (`licensee detect .`). Le fichier [`LICENSE`](LICENSE) est le texte officiel complet et la licence s'applique.

La licence porte sur le droit d'auteur ; elle ne constitue ni validation clinique, ni certification, ni affiliation. Le cadre est fourni « tel quel », sans garantie (section 5 du `LICENSE`).
