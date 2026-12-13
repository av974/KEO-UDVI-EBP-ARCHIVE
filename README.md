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

`.github/keo-mcp/keo_mcp_server.py` est un serveur MCP local en STDIO, en lecture seule et sans accès réseau. Il lit directement l’archive, mais n'est ni lancé ni configuré automatiquement : le client MCP de l'utilisateur doit l'enregistrer. Les fichiers contenus dans les ZIP ne sont pas chargés automatiquement par Copilot comme instructions, agent ou skill. Les intégrations A2A/MCP/OpenAPI du paquet Plugins restent des gabarits non déployés.

## Contrôles reproduits

Le 2026-12-13, les contrôles structurels ont été rejoués dans un répertoire temporaire : skill 14/14, agent 10/10, plugins 10/10 et instructions personnalisées 6/6 (40/40 au total). Cela ne valide pas le comportement dans les plateformes IA, les intégrations non déployées ni une quelconque validation clinique.

## Licence

L'archive et ses six ZIP internes ne contiennent pas de fichier de licence. La licence du dépôt canonique du maître n'est pas incluse dans cette archive et sa portée sur les autres paquets n'est pas établie ici. La disponibilité publique du dépôt ne constitue pas à elle seule une autorisation générale de réutilisation.
