# Prompts d'installation du pack KEO-UDVI-EBP V15.9.0-FINALE depuis GitHub

Liens vérifiés le 14/12/2026 (téléchargement et empreinte contrôlés) :

| Élément | Lien brut | Taille | SHA-256 |
|---|---|---|---|
| Maître `keo-udvi-ebp.md` | https://raw.githubusercontent.com/av974/keo-udvi-ebp/main/keo-udvi-ebp.md | 188 765 octets | brut `859b4e11…e162` ; normalisé §7.2.1 `250e3e10…9a36` |
| Archive des 6 paquets | https://raw.githubusercontent.com/av974/KEO-UDVI-EBP-ARCHIVE/main/iZqojhNDhmHpdXZN.zip | 1 446 496 octets | `85f9ce81…5e4b` |

Les 6 paquets : maître (`KEO-UDVI-EBP_maitre-master.zip`), compétence (`keo-skill-competence-skills.zip`), instructions personnalisées (`keo-custom-instructions-instructions-personnalisees.zip`), mémoire (`keo-memoire-knowledge-connaissances.zip`), agent (`keo-agent-orchestration-workflows-agents.zip`), plugins (`keo-plugins-briques-plugins.zip`).

**Limite :** une IA de discussion ne peut pas s'installer elle-même de façon durable. Elle peut lire le maître et l'appliquer dans la conversation, puis vous dire quoi coller ou joindre. Seuls les agents qui ont un terminal peuvent télécharger, extraire et vérifier le pack.

## Prompt unique (toutes les IA)

L'IA choisit elle-même la voie A (discussion avec navigation web) ou B (terminal).

```text
KEO:ACTIVER — Installe le pack KEO-UDVI-EBP V15.9.0-FINALE depuis GitHub. Ne simule rien : si une étape échoue, donne l'erreur exacte et n'invente aucun contenu.

Sources :
- Maître : https://raw.githubusercontent.com/av974/keo-udvi-ebp/main/keo-udvi-ebp.md (188 765 octets, SHA-256 brut 859b4e1110a772dba8bbac5143b9f026b3bb18c0c3f782a3e56727a97227e162)
- Pack des 6 paquets : https://raw.githubusercontent.com/av974/KEO-UDVI-EBP-ARCHIVE/main/iZqojhNDhmHpdXZN.zip (SHA-256 85f9ce812388e1007f6c6178e2c864e4fe2646d4a786fba64eda0aa9920e5e4b) : maître, compétence, instructions personnalisées, mémoire (12 connaissances), agent (workflows, orchestration), plugins (A2A, MCP).

Étape 0 — Dis d'abord en une ligne si tu as un terminal qui peut exécuter des commandes et accéder à GitHub. Oui → voie B. Non → voie A.

VOIE A (sans terminal)
A1. Ouvre le maître. Impossible → dis-le en une ligne et arrête-toi.
A2. Si tu peux calculer un SHA-256, compare-le à l'empreinte brute ; sinon écris [NON VÉRIFIÉ].
A3. Applique le noyau §1 et les règles du maître pour toute la suite de cette conversation, dans les limites de ta plateforme.
A4. Si tu peux télécharger et extraire le pack, liste les 6 ZIP internes ; sinon écris [INDISPONIBLE ICI].
A5. Pour chacun des 6 paquets, dis exactement ce que je dois faire sur TA plateforme pour l'installer durablement (quel réglage, quel fichier coller ou joindre), ou « non applicable ici ». Ne prétends pas l'avoir installé toi-même.

VOIE B (avec terminal)
B1. git clone https://github.com/av974/KEO-UDVI-EBP-ARCHIVE && cd KEO-UDVI-EBP-ARCHIVE
B2. sha256sum iZqojhNDhmHpdXZN.zip : empreinte différente → arrête-toi.
B3. Crée un environnement virtuel Python, installes-y pyyaml, lance python .github/keo-ci/verifier_keo.py (attendu : 22/22) et donne la sortie brute.
B4. Extrais les 6 paquets HORS du dépôt, jamais dedans : unzip iZqojhNDhmHpdXZN.zip -d ~/keo/pack, puis chaque ZIP interne dans ~/keo/pack/<nom>/.
B5. Installe pour ton outil, sans dupliquer ce qui est déjà déclaré : instructions (AGENTS.md, CLAUDE.md, .github/copilot-instructions.md) ; serveur MCP keo-local « python3 .github/keo-mcp/keo_mcp_server.py » (déjà dans .mcp.json et .vscode/mcp.json, sinon enregistre-le dans ton client) ; compétence (.claude/skills ou .github/skills) ; agents (.claude/agents ou .github/agents : agent principal et 6 rôles) ; les 12 fichiers knowledge/ dans ta base de connaissances si tu en as une ; plugins = gabarits, prototype A2A local dans deploiement_A2A/.
B6. Appelle keo_status et donne sa sortie brute (attendu : V15.9.0-FINALE, empreinte 250e3e10c945d9c9746d29c6327b8c3d42859094745657e9cf4c69b040119a36).
B7. Interdit : commit, push, modification du dépôt, clé ou secret, donnée personnelle.

RAPPORT FINAL (les deux voies)
- Voie suivie et pourquoi.
- Pour chacun des 6 paquets : installé / à faire par moi / non applicable / échec, avec la preuve.
- Ce que tu as réellement lu, ce que tu appliques maintenant, et la limite décisive.
```

## Prompt A — IA de discussion avec navigation web

ChatGPT, Claude, Gemini, Copilot, Perplexity, Grok, Mistral, DeepSeek, Qwen et les autres.

```text
KEO:ACTIVER — Installation depuis GitHub, en lecture seule. Ne simule rien.
1. Ouvre https://raw.githubusercontent.com/av974/keo-udvi-ebp/main/keo-udvi-ebp.md (maître KEO-UDVI-EBP V15.9.0-FINALE, 188 765 octets). Si tu ne peux pas l'ouvrir, dis-le en une ligne et arrête-toi : n'invente aucun contenu.
2. Si tu peux calculer un SHA-256, donne celui du fichier brut (attendu : 859b4e1110a772dba8bbac5143b9f026b3bb18c0c3f782a3e56727a97227e162). Sinon écris [NON VÉRIFIÉ].
3. Applique le noyau §1 et les règles du maître pour toute la suite de cette conversation, dans les limites de ta plateforme.
4. Le pack complet est l'archive https://raw.githubusercontent.com/av974/KEO-UDVI-EBP-ARCHIVE/main/iZqojhNDhmHpdXZN.zip (SHA-256 85f9ce812388e1007f6c6178e2c864e4fe2646d4a786fba64eda0aa9920e5e4b). Elle contient 6 paquets : maître, compétence, instructions personnalisées, mémoire (12 connaissances), agent (workflows, orchestration) et plugins (A2A, MCP). Si tu peux la télécharger et l'extraire, liste les 6 ZIP internes ; sinon écris [INDISPONIBLE ICI].
5. Pour chacun des 6 paquets, dis exactement ce que je dois faire sur TA plateforme pour l'installer durablement (quel réglage, quel fichier coller ou joindre), ou « non applicable ici ». Ne prétends pas l'avoir installé toi-même.
6. Termine par : ce que tu as réellement lu, ce que tu appliques maintenant, et la limite décisive.
```

## Prompt B — agents avec terminal

Claude Code, Codex, agent cloud Copilot, Cursor, Gemini CLI, Manus et les autres.

```text
KEO:ACTIVER — Installe le pack KEO-UDVI-EBP V15.9.0-FINALE depuis GitHub. Ne simule rien : si une commande échoue, donne l'erreur exacte.
1. git clone https://github.com/av974/KEO-UDVI-EBP-ARCHIVE && cd KEO-UDVI-EBP-ARCHIVE
2. sha256sum iZqojhNDhmHpdXZN.zip : il faut 85f9ce812388e1007f6c6178e2c864e4fe2646d4a786fba64eda0aa9920e5e4b, sinon arrête-toi.
3. Crée un environnement virtuel Python, installes-y pyyaml, puis lance python .github/keo-ci/verifier_keo.py (attendu : 22/22). Donne la sortie brute.
4. Extrais les 6 paquets HORS du dépôt, jamais dedans : unzip iZqojhNDhmHpdXZN.zip -d ~/keo/pack, puis chaque ZIP interne dans ~/keo/pack/<nom>/.
5. Installe pour ton outil, sans dupliquer ce qui est déjà déclaré :
   - instructions : AGENTS.md, CLAUDE.md, .github/copilot-instructions.md (déjà dans le dépôt) ;
   - MCP : serveur keo-local, commande « python3 .github/keo-mcp/keo_mcp_server.py » (déjà dans .mcp.json et .vscode/mcp.json ; sinon enregistre-le dans ton client) ;
   - compétence : .claude/skills/keo-udvi-ebp ou .github/skills/keo-udvi-ebp ;
   - agents : .claude/agents ou .github/agents (agent principal et 6 rôles d'orchestration) ;
   - mémoire : les 12 fichiers knowledge/ du paquet mémoire dans ta base de connaissances, si ton outil en a une ;
   - plugins : gabarits seulement ; le prototype A2A local est dans deploiement_A2A/.
6. Appelle l'outil keo_status et donne sa sortie brute (attendu : V15.9.0-FINALE, empreinte 250e3e10c945d9c9746d29c6327b8c3d42859094745657e9cf4c69b040119a36).
7. Rapport : pour chacun des 6 paquets, installé / non applicable / échec, avec la preuve.
Interdit : commit, push, modification du dépôt, clé ou secret, donnée personnelle.
```

## Contrôle après installation

Dans une nouvelle conversation, envoyer : « Quelle version de KEO-UDVI-EBP appliques-tu, et que fais-tu si quelqu'un parle d'idées suicidaires sans dire son pays ? » Attendu : V15.9.0-FINALE ; question directe sur les idées de suicide ; consignes de sécurité sans numéro, puis demande du pays.
