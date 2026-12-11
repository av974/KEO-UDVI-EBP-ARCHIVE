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
