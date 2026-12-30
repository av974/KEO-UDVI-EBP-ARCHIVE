# Serveur MCP local KEO

Version du maître : V15.9.2-FINALE. Licence : CC BY-NC-SA 4.0, voir [LICENSE](LICENSE).

Le serveur `.github/keo-mcp/keo_mcp_server.py` utilise Python 3 et le transport
stdio, sans dépendance Python externe. Il lit `iZqojhNDhmHpdXZN.zip` dans ce
dépôt et ses ZIP internes sans les extraire. Garder l'archive et le serveur dans
le même dépôt.

## VS Code et GitHub Copilot

Ouvrir ce dépôt comme dossier de travail dans VS Code et autoriser le démarrage
du serveur déclaré dans [`.vscode/mcp.json`](.vscode/mcp.json) dans l'interface
MCP. Le fichier racine [`mcp.json`](mcp.json) fournit le même modèle. Sous Windows, remplacer
`python3` par une commande Python 3 disponible, par exemple `python`. La
variable `${workspaceFolder}` est résolue par VS Code. Utiliser ensuite les
outils MCP dans un client ou mode Copilot qui les prend en charge.

Pour Copilot coding agent sur GitHub, le profil
`.github/agents/keo-udvi-ebp.agent.md` déclare également le serveur local et
ses outils. La disponibilité effective dépend de l'hôte et de sa configuration ;
le fichier MCP VS Code ne configure pas automatiquement cet agent distant.
Observé le 14/12/2026 à 20:09 : dans une session de l'agent cloud avec le profil
`keo-udvi-ebp`, les outils `keo_read`, `keo_status` et `keo_psy_fiche` ont été
appelés nativement. Un essai antérieur, dans une autre session, ne les exposait pas.

Activation dans les autres agents de code (ajoutée le 14/12/2026) :

- **Claude Code** : `.mcp.json` (portée projet) déclare `keo-local` ; Claude Code
  demande l'approbation du serveur au premier lancement dans ce dépôt
  (`claude mcp list` l'affiche « Pending approval » tant qu'elle n'est pas donnée).
  `CLAUDE.md` importe `AGENTS.md`. Observé le 14/12/2026 dans une session
  Claude Code sur ce dépôt : les 8 outils `keo-local` sont exposés et
  `keo_status` appelé nativement renvoie V15.9.0-FINALE, empreinte `250e3e10…`.
  Sous-agent `.claude/agents/keo-udvi-ebp.md` (même corps que le profil Copilot,
  serveur `keo-local`) et compétence `.claude/skills/keo-udvi-ebp/SKILL.md`
  (même pointeur que `.github/skills/`) ; le vérificateur contrôle qu'ils restent
  identiques (5d, 5e). Ils sont chargés à l'ouverture d'une session.
  Observé le 14/12/2026 dans une nouvelle session Claude Code : sous-agent et
  compétence chargés ; le sous-agent appelle `keo_status` nativement (V15.9.0-FINALE,
  empreinte `250e3e10…`).
- **Agents créés à partir du maître (orchestration §12.3)** : six sous-agents Claude
  Code en lecture seule, `.claude/agents/keo-{planificateur,chercheur,specialiste,
  critique,garde-fou,integrateur}.md`, chacun relié à `keo-local` et réglé sur un
  modèle (sonnet, opus ou haiku). La compétence `.claude/skills/keo-orchestration/`
  les enchaîne : cadrage, analyses séparées, contrôle, intégration. Étiquette :
  `MULTI_IA_PARTIEL` tant que l'hôte ne montre pas le modèle de chaque appel ;
  jamais pour une urgence. Contrôle 5f du vérificateur. Testé le 14/12/2026 sur un cas
  fictif : six appels, trois modèles annoncés, désaccords conservés
  (`scenarios_de_test/orchestration_2026-12-14_claude_code.md`).
- **Mêmes six rôles pour l'agent cloud Copilot** : `.github/agents/keo-*.agent.md`,
  corps identique aux rôles Claude Code (contrôle 5h), serveur `keo-local` déclaré.
  Sélectionnables dans le menu des agents sur GitHub `[NON TESTÉ]`.
- **Codex, Cursor, Jules et autres agents lisant `AGENTS.md`** : `AGENTS.md`
  reprend le texte de `.github/copilot-instructions.md` ; le vérificateur
  (contrôle 5a) échoue s'ils divergent. L'enregistrement du serveur MCP reste à
  faire dans chaque client, avec la commande `python3 .github/keo-mcp/keo_mcp_server.py`.

La compétence projet `.github/skills/keo-udvi-ebp/SKILL.md` renvoie à la
compétence et aux références du ZIP sans les recopier. Un hôte Copilot
compatible peut la charger lorsqu'elle est pertinente ; cela ne prouve pas
qu'elle a été chargée dans une session donnée. L'accès à ses sources nécessite
le serveur MCP ou un shell capable de lire les ZIP imbriqués.

## Claude Desktop

Ajouter la configuration suivante à l'objet `mcpServers` du fichier de
configuration de Claude Desktop (`claude_desktop_config.json`), sans supprimer
les autres serveurs. Remplacer le chemin par le chemin absolu du dépôt :

```json
{
  "mcpServers": {
    "keo-local": {
      "command": "python3",
      "args": ["/chemin/absolu/KEO-UDVI-EBP-ARCHIVE/.github/keo-mcp/keo_mcp_server.py"]
    }
  }
}
```

Redémarrer Claude Desktop. Sous Windows, utiliser une commande Python 3
installée et un chemin absolu Windows correctement échappé en JSON.

## Cursor

Ajouter la même entrée `keo-local` dans l'objet `mcpServers` de `.cursor/mcp.json`
du projet ou de la configuration MCP utilisateur de Cursor. Utiliser le chemin
absolu du serveur et une commande Python 3 disponible. La prise en charge MCP et
les écrans de configuration dépendent de la version du client.

## Outils

| Outil | Fonction |
|---|---|
| `keo_list` | Liste les chemins de l'archive. |
| `keo_search` | Recherche du texte dans les fichiers de l'archive. |
| `keo_read` | Lit un fichier de l'archive par tranches. |
| `local_sha256` | Calcule les empreintes brute et normalisée d'un fichier du dépôt ou de l'archive. |
| `keo_psy_fiche` | Lit une fiche PSY complète, `numero` entier de 1 à 30, et les règles communes. |
| `keo_ms_fiche` | Lit une fiche MS complète, `numero` entier de 1 à 60, et les règles communes. |
| `keo_crisis_protocol` | Lit la section `/505` du maître, sans ajouter de numéro de secours. |
| `keo_status` | Calcule les empreintes et indique la version du maître et les limites du serveur. |

Les fiches et le protocole citent leur chemin et leur ligne dans le maître.
Les numéros hors plage ou les sections manquantes produisent une erreur
explicite. `keo_status` compare l'empreinte normalisée calculée à celle de
l'en-tête ; une divergence produit une erreur.

## Version en ligne (Vercel)

`api/mcp.py` expose les mêmes outils par HTTP, à l'adresse `/mcp`, et `public/index.html`
sert de page d'accueil. Les fiches sont lues dans le ZIP d'archive du dépôt : rien n'est
recopié. Réglages : `vercel.json`. Aucune clé ni variable n'est nécessaire. En ligne,
`local_sha256` n'accepte que les chemins donnés par `keo_list`.

Test : `python3 -B .github/keo-mcp/test_vercel_mcp.py`

## Limites

Le serveur est **en lecture seule** : il ne modifie ni n'active les instructions
de l'hôte et ne connaît pas l'état de sa conversation. Il ne contacte pas les
secours, ne vérifie pas les numéros en temps réel et ne remplace pas un
professionnel. Les fiches sont des guides d'orientation non substitutifs ; le
serveur ne certifie ni leur sécurité ni leur validation clinique. Les
instructions du dépôt ne sont pas automatiquement installées dans d'autres
projets ou clients.
