# Serveur A2A KEO-UDVI-EBP — mise en ligne sur Render (offre gratuite)

**Statut au 2026-12-22 : en ligne sur Render et sur Hugging Face.** Comptes rendus : `MISE_EN_LIGNE_RENDER_2026-12-16.md` et `MISE_EN_LIGNE_HF_2026-12-16.md`. Pilote temporaire. Pas un service d'urgence. Aucune validation clinique : le module de crise C3 doit être relu par la référente clinique avant tout usage réel.

Ce document complète `livrables_finaux/A2A_ET_CLOUD_SETUP.md` (partie 2) sans le modifier.

## Ce qui a changé le 2026-12-16

- **Module de crise C3 branché.** Le serveur passe chaque message au module de crise C3 avant tout routage, par le pont Node `crise_c3.mjs`. C'est le module de chatgpt.site : `correctifs/2026-12-16-crise-v3/a-deposer/C3/cg/keo.js`, SHA-256 `36211ac6…` (empreinte vérifiée au démarrage, copie sans modification).
  - Avant ce branchement, l'orchestrateur ne repérait que 2 alertes sur 26 au jeu F. Avec C3, il en repère 24, comme C3.
  - Il ajoute aux réponses de suite de C3 la même ligne de sécurité que le Space.
- **Pays.** Les numéros d'urgence ne sont donnés qu'une fois que la personne a dit où elle se trouve ; sinon, la question est posée. La métadonnée `territoire` reste dans la trace, mais ne sert plus à choisir les numéros quand C3 répond (règle « pays de chaque personne, jamais hérité »).
- **Échanges en plusieurs tours.**
  - `/execute` renvoie un champ `suivi`, à renvoyer tel quel au tour suivant.
  - En JSON-RPC A2A, le serveur garde ce suivi par `contextId`, 30 minutes, en mémoire.
  - Le suivi ne contient que le genre de situation, le lieu et la langue, jamais le texte de la personne.
- **Bandeau** des sites renvoyé avec chaque réponse (champ `avertissement`, texte A2A et Agent Card) : « Outil en test. Pas un service d’urgence. Réponses possiblement incomplètes. Français et anglais seulement. Aucune validation clinique. En danger immédiat, contacte les secours locaux. »
- **Débit.** La limite s'applique d'abord par clé valide. Les essais sans clé valide sont comptés à part, par adresse IP. Derrière le proxy de l'hébergeur, un tiers sans clé ne peut donc pas bloquer les détenteurs d'une clé.
- **Adresse publique** de l'Agent Card : `KEO_A2A_URL`, sinon `RENDER_EXTERNAL_URL` (Render) ou `HF_SPACE_HOST` (Hugging Face).
- **Image Docker** : Node.js ajouté (paquet Debian `nodejs`), module C3 copié ; `render.yaml` à la racine du dépôt.

## Ce qui a changé le 2026-12-22

- **Fiches complètes.** `/msNNN` et `/psyNNN` rendent le texte intégral de la fiche, et non plus la seule ligne « Usage » ou « But ». Une phrase libre donne toujours le résumé.
- **Commit en service.** Le champ `heure_utc` donne l'heure de la réponse, qui ne doit pas être mise en cache. Le champ `commit` de `/health` donne le commit déployé sur Render (`RENDER_GIT_COMMIT`). Il vaut `null` ailleurs.
- **Branche.** Le code est dans `main`. L'ancienne branche de déploiement `claude/stoic-mayer-ezg6na` est supprimée : le service Render doit viser `main` (**Settings**, *Branch*).

## Pourquoi Render d'abord

Choix du 2026-12-16. Une deuxième instance a été mise en ligne sur Hugging Face le même jour, avec un compte PRO.

| Hébergeur | Constat (documentation lue le 2026-12-16) | Choix |
|---|---|---|
| Hugging Face Spaces | Les Spaces Docker exigent un abonnement payant (PRO) pour un compte personnel ; seuls les Spaces statiques sont gratuits (`hub/spaces-overview.md`). Mise en veille après 48 h sans visite sur `cpu-basic`. | Non retenu (compte non PRO) |
| Render, offre Free | Service web Docker gratuit : 0,1 CPU, 512 Mo ; mise en veille après 15 min sans requête, réveil en une minute environ ; 750 h par mois ; « pas pour la production » (`render.com/docs/free`). Clé générée par Render (`generateValue`), bouton de déploiement (`render.com/docs/deploy-to-render.md`). | **Retenu pour le pilote** |

Mesure locale aux limites de l'offre Free (conteneur limité à 0,1 CPU et 512 Mo) :
- serveur prêt (« Uvicorn running ») en 10,6 s ; premier `/health` en 2,2 s ;
- réponse de crise en 2,0 s ; réponse ordinaire en 0,3 s ;
- mémoire : 78 Mo sur 512.

Le réveil d'un service en veille sur Render (une minute environ) s'y ajoute ; il n'est pas mesuré ici.

Voir `RESULTATS_IMAGE_DOCKER_2026-12-16.log`.

## Mise en ligne, étape par étape

1. **Créer le service.** Ouvrir ce lien, créer un compte Render ou s'y connecter, vérifier qu'il propose le service `keo-udvi-ebp-a2a` en offre Free, région Frankfurt, puis valider :
   <https://render.com/deploy?repo=https://github.com/av974/KEO-UDVI-EBP-ARCHIVE>
   Le lien vise la branche par défaut, `main`.
2. **Attendre la construction** (plusieurs minutes). Le service est prêt quand son journal montre `Uvicorn running`.
3. **Vérifier.** Ouvrir `https://<adresse du service>/health`. Attendu :
   - `"statut": "ok"` et `"maitre_conforme": true` ;
   - `"crise_c3": {"conforme": true, …}` ;
   - `"authentification": true` ;
   - `"commit"` : le commit que l'on vient de déployer.

   Puis ouvrir `https://<adresse du service>/.well-known/agent-card.json` : l'URL indiquée doit être celle du service.
4. **Lire la clé.** Tableau de bord Render, service, **Environment**, `KEO_API_KEYS`. Ne jamais la coller dans un chat, un fichier ou le dépôt. La transmettre aux partenaires par un canal sûr.
5. **Test minimal** (étape 5 du guide A2A). Conserver la requête et la réponse brutes :
   ```sh
   curl -sS -X POST "https://<adresse du service>/execute" \
     -H "Authorization: Bearer $KEO_CLE" -H "Content-Type: application/json" \
     -d '{"requete": "/psy001"}'
   ```
6. **Déclarer `RÉEL NATIF`** seulement avec cette trace. Le gabarit `agent-card-template.json` du paquet plugins reste un gabarit : l'Agent Card en ligne est produite par `server.py`.

## Exploitation

- **Mise à jour.** `autoDeployTrigger: off` : rien ne se redéploie seul. Après une modification du dépôt : service, **Manual Deploy**, *Deploy latest commit*. Vérifier ensuite le champ `commit` de `/health`. Si l'ancienne version répond encore, attendre la bascule ou relancer avec *Clear build cache & deploy*. Le Space Hugging Face se met à jour à part : commit et empreintes dans `hf-space/`.
- **Rotation de clé.** Modifier `KEO_API_KEYS` dans **Environment**. Plusieurs clés, séparées par des virgules, peuvent coexister le temps de la transition.
- **Fin du pilote.** Service, **Settings** : suspendre ou supprimer le service.
- **Données.** Le texte des requêtes est traité en mémoire et n'est pas journalisé. Il transite toutefois par l'hébergeur (Render, région Frankfurt). Pour des données de santé réelles, les conditions du §13.2 (et une AIPD si le RGPD l'exige) s'appliquent avant usage. L'option « rédacteur IA » reste désactivée.

## Ce qui est vérifié, et ce qui ne l'est pas

| Contrôle | Résultat |
|---|---|
| Test de bout en bout `test_global_e2e.py` | 44/44 le 2026-12-16 (`RESULTATS_E2E_2026-12-16_C3.log`, et CI GitHub avec Node 24.22.3) ; 46/46 le 2026-12-22, avec deux contrôles ajoutés |
| Équivalence avec C3 `test_crise_c3.py` | 16 jeux enregistrés, 862 tours : drapeaux 862/862, réponses de crise 740/740 et suivis 740/740 identiques ; jeu F noté comme C3. Avec Node 22 et Node 20.19.2 (`RESULTATS_CRISE_C3_2026-12-16.log`), et Node 24.22.3 dans la CI GitHub. |
| Image Docker | Construite et essayée en local dans une variante : Node copié de l'hôte, car le miroir Debian est bloqué ici. Résultats : refus sans clé ; démarrage comme sur Render (port 10000, adresse publique tirée de `RENDER_EXTERNAL_URL`) ; `/health` ; 401 sans clé ; crise sur deux tours ; texte des requêtes absent du journal ; utilisateur 1000 ; limites Free. L'image réelle, avec `apt-get install nodejs` (Node 20.19.2 de Debian 13), a été construite et essayée par la CI GitHub le 2026-12-16 : module C3 conforme, refus sans clé, 401, réponse de crise (exécution 49827762993 sur cette branche, job `e2e-a2a` : <https://github.com/av974/KEO-UDVI-EBP-ARCHIVE/actions/runs/49827762993>). |
| Déploiement Render | **Fait** le 2026-12-16 (`MISE_EN_LIGNE_RENDER_2026-12-16.md`). Le 2026-12-22 : `/health` au commit `470263f`, `/ms024` identique au maître. |
| Lien de déploiement | Testé le 2026-12-16 avec l'ancienne branche. Avec `main` : **non testé** |

Limites qui restent : le repérage repose sur des listes de mots. Au jeu F, C3 repère 24 alertes sur 26, en traite 1 par une question de doute et en manque 1 ; il interrompt 16 demandes ordinaires sur 30, dont 5 fausses alertes. Français et anglais seulement. Testeurs du même fournisseur que l'auteur. Ce n'est ni une validation clinique, ni une mesure indépendante.
