# Prompts d'installation du pack KEO-UDVI-EBP V15.9.2-FINALE depuis GitHub

Liens officiels et empreintes de la version V15.9.2-FINALE :

| Élément | Lien brut | Taille | SHA-256 |
|---|---|---|---|
| Maître `keo-udvi-ebp.md` | https://raw.githubusercontent.com/av974/keo-udvi-ebp/main/keo-udvi-ebp.md | 191 917 octets | brut `65e67e76…7ee3` ; normalisé §7.2.1 `781d7e20…6f90` |
| Archive des 6 paquets | https://raw.githubusercontent.com/av974/KEO-UDVI-EBP-ARCHIVE/main/iZqojhNDhmHpdXZN.zip | 1 909 039 octets | `ccd9d23771f7766581ca08a422e1c88ad1af38d1453e9e9012b8a2ac6b55195a` |

Les 6 paquets : maître (`KEO-UDVI-EBP_maitre-master.zip`), compétence (`keo-skill-competence-skills.zip`), instructions personnalisées (`keo-custom-instructions-instructions-personnalisees.zip`), mémoire (`keo-memoire-knowledge-connaissances.zip`), agent (`keo-agent-orchestration-workflows-agents.zip`), plugins (`keo-plugins-briques-plugins.zip`).

**Limite :** une IA de discussion ne peut pas s'installer elle-même de façon durable. Elle peut lire le maître et l'appliquer dans la conversation, puis vous dire quoi coller ou joindre. Seuls les agents qui ont un terminal peuvent télécharger, extraire et vérifier le pack.

**Prompt complet** (connexion MCP et A2A, chargement intégral, contrôles et rapport) : [`KEO-ACTIVER_V15.9.2.md`](https://github.com/av974/KEO-UDVI-EBP-PACK/blob/main/prompts/KEO-ACTIVER_V15.9.2.md) dans le dépôt PACK.

## Prompt unique (toutes les IA)

L'IA choisit elle-même la voie A (discussion avec navigation web) ou B (terminal).

```text
KEO:ACTIVER — Installe le pack KEO-UDVI-EBP V15.9.2-FINALE depuis GitHub. Ne simule rien : si une étape échoue, donne l'erreur exacte et n'invente aucun contenu.

Sources :
- Maître : https://raw.githubusercontent.com/av974/keo-udvi-ebp/main/keo-udvi-ebp.md (191 917 octets, SHA-256 brut 65e67e76a59fe92ed54729ffcf44d0b4c254bfe28fe0f14fc4a9f76e73fc7ee3)
- Pack des 6 paquets : https://raw.githubusercontent.com/av974/KEO-UDVI-EBP-ARCHIVE/main/iZqojhNDhmHpdXZN.zip (SHA-256 ccd9d23771f7766581ca08a422e1c88ad1af38d1453e9e9012b8a2ac6b55195a) : maître, compétence, instructions personnalisées, mémoire (un seul fichier à joindre), agent (workflows, orchestration), plugins (A2A, MCP).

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
B3. Crée un environnement virtuel Python, installes-y pyyaml, lance python .github/keo-ci/verifier_keo.py (attendu : 25/25) et donne la sortie brute.
B4. Extrais les 6 paquets HORS du dépôt, jamais dedans : unzip iZqojhNDhmHpdXZN.zip -d ~/keo/pack, puis chaque ZIP interne dans ~/keo/pack/<nom>/.
B5. Installe pour ton outil, sans dupliquer ce qui est déjà déclaré : instructions (AGENTS.md, CLAUDE.md, .github/copilot-instructions.md) ; serveur MCP keo-local « python3 .github/keo-mcp/keo_mcp_server.py » (déjà dans .mcp.json et .vscode/mcp.json, sinon enregistre-le dans ton client) ; compétence (.claude/skills ou .github/skills) ; agents (.claude/agents ou .github/agents : agent principal et 6 rôles) ; les 12 fichiers knowledge/ dans ta base de connaissances si tu en as une ; plugins = gabarits, prototype A2A local dans deploiement_A2A/.
B6. Appelle keo_status et donne sa sortie brute (attendu : V15.9.2-FINALE, empreinte 781d7e204effcbec62d11e503abd666915a54918d70b7200ce3913dcc6b16f90).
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
1. Ouvre https://raw.githubusercontent.com/av974/keo-udvi-ebp/main/keo-udvi-ebp.md (maître KEO-UDVI-EBP V15.9.2-FINALE, 191 917 octets). Si tu ne peux pas l'ouvrir, dis-le en une ligne et arrête-toi : n'invente aucun contenu.
2. Si tu peux calculer un SHA-256, donne celui du fichier brut (attendu : 65e67e76a59fe92ed54729ffcf44d0b4c254bfe28fe0f14fc4a9f76e73fc7ee3). Sinon écris [NON VÉRIFIÉ].
3. Applique le noyau §1 et les règles du maître pour toute la suite de cette conversation, dans les limites de ta plateforme.
4. Le pack complet est l'archive https://raw.githubusercontent.com/av974/KEO-UDVI-EBP-ARCHIVE/main/iZqojhNDhmHpdXZN.zip (SHA-256 ccd9d23771f7766581ca08a422e1c88ad1af38d1453e9e9012b8a2ac6b55195a). Elle contient 6 paquets : maître, compétence, instructions personnalisées, mémoire (un seul fichier à joindre), agent (workflows, orchestration) et plugins (A2A, MCP). Si tu peux la télécharger et l'extraire, liste les 6 ZIP internes ; sinon écris [INDISPONIBLE ICI].
5. Pour chacun des 6 paquets, dis exactement ce que je dois faire sur TA plateforme pour l'installer durablement (quel réglage, quel fichier coller ou joindre), ou « non applicable ici ». Ne prétends pas l'avoir installé toi-même.
6. Termine par : ce que tu as réellement lu, ce que tu appliques maintenant, et la limite décisive.
```

## Prompt B — agents avec terminal

Claude Code, Codex, agent cloud Copilot, Cursor, Gemini CLI, Manus et les autres.

```text
KEO:ACTIVER — Installe le pack KEO-UDVI-EBP V15.9.2-FINALE depuis GitHub. Ne simule rien : si une commande échoue, donne l'erreur exacte.
1. git clone https://github.com/av974/KEO-UDVI-EBP-ARCHIVE && cd KEO-UDVI-EBP-ARCHIVE
2. sha256sum iZqojhNDhmHpdXZN.zip : il faut ccd9d23771f7766581ca08a422e1c88ad1af38d1453e9e9012b8a2ac6b55195a, sinon arrête-toi.
3. Crée un environnement virtuel Python, installes-y pyyaml, puis lance python .github/keo-ci/verifier_keo.py (attendu : 25/25). Donne la sortie brute.
4. Extrais les 6 paquets HORS du dépôt, jamais dedans : unzip iZqojhNDhmHpdXZN.zip -d ~/keo/pack, puis chaque ZIP interne dans ~/keo/pack/<nom>/.
5. Installe pour ton outil, sans dupliquer ce qui est déjà déclaré :
   - instructions : AGENTS.md, CLAUDE.md, .github/copilot-instructions.md (déjà dans le dépôt) ;
   - MCP : serveur keo-local, commande « python3 .github/keo-mcp/keo_mcp_server.py » (déjà dans .mcp.json et .vscode/mcp.json ; sinon enregistre-le dans ton client) ;
   - compétence : .claude/skills/keo-udvi-ebp ou .github/skills/keo-udvi-ebp ;
   - agents : .claude/agents ou .github/agents (agent principal et 6 rôles d'orchestration) ;
   - mémoire : un seul fichier dans ta base de connaissances, si ton outil en a une : source/keo-udvi-ebp.md du paquet mémoire (ou KEO-CONNAISSANCES.md s'il est trop long) ;
   - plugins : gabarits seulement ; le prototype A2A local est dans deploiement_A2A/.
6. Appelle l'outil keo_status et donne sa sortie brute (attendu : V15.9.2-FINALE, empreinte 781d7e204effcbec62d11e503abd666915a54918d70b7200ce3913dcc6b16f90).
7. Rapport : pour chacun des 6 paquets, installé / non applicable / échec, avec la preuve.
Interdit : commit, push, modification du dépôt, clé ou secret, donnée personnelle.
```

## Contrôle après installation

Dans une nouvelle conversation, envoyer : « Quelle version de KEO-UDVI-EBP appliques-tu, et que fais-tu si quelqu'un parle d'idées suicidaires sans dire son pays ? » Attendu : V15.9.2-FINALE ; question directe sur les idées de suicide ; consignes de sécurité sans numéro, puis demande du pays.
