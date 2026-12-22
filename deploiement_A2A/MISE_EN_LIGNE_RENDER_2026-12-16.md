# Serveur A2A KEO-UDVI-EBP — en ligne sur Render (pilote)

**Statut au 2026-12-16, 15:32 UTC : en ligne, pilote temporaire.** Pas un service d'urgence. Aucune validation clinique : le module de crise C3 doit être relu par la référente clinique avant tout usage réel.

Ce document complète `DEPLOIEMENT_EN_LIGNE.md` sans le modifier : le statut « prêt à déployer, pas encore en ligne » de ce guide date d'avant la mise en ligne.

## Adresses

- Service : <https://keo-udvi-ebp-a2a.onrender.com>
- Agent Card : <https://keo-udvi-ebp-a2a.onrender.com/.well-known/agent-card.json>
- État du service : <https://keo-udvi-ebp-a2a.onrender.com/health>
- Requêtes (`/execute` et JSON-RPC A2A) : clé Bearer obligatoire. La clé est générée par Render (`KEO_API_KEYS`) ; elle n'est pas dans le dépôt.

## Mise en ligne

- Blueprint Render créé à partir de `render.yaml` : branche `claude/stoic-mayer-ezg6na`, commit `17e5c88` ; service web Docker, offre Free, région Frankfurt.
- Le lien de déploiement fonctionne avec cette branche, dont le nom contient « / » : Render l'a reconnue.
- Render a demandé une carte bancaire pour vérifier l'identité : autorisation temporaire de 1 $, « not a charge » selon Render. Avec une carte enregistrée, la bande passante au-delà de 5 Go par mois est facturée 0,15 $ par Go (`render.com/pricing`, lu le 2026-12-16). Sans carte, Render aurait suspendu le service au lieu de facturer.

## Test en ligne

Script : `test_en_ligne.py`. Résultat : **11/11** (`RESULTATS_EN_LIGNE_2026-12-16.log`).

- `/health` : maître conforme, authentification active, module C3 conforme (Node 20.19.2), adresse publique exacte.
- Agent Card : URL publique et schéma Bearer.
- `/psy001` avec clé : fiche PSY001 lue dans le maître.
- Crise : régime URGENCE par C3, pays demandé, aucun numéro donné. Au tour suivant, « Je suis à La Réunion » donne le 15 (SAMU), le 112, le 114 et le 3114.
- Demande ordinaire : non interrompue.
- Client A2A officiel (JSON-RPC) : deux tours dans le même contexte.

Non testé en ligne : le refus sans clé (401). Le proxy du bac à sable de test ajoute la clé à chaque requête vers ce service. Ce refus est vérifié en local et dans la CI.

Pour refaire le test, avec la clé lue dans Render (onglet **Environment**) et jamais écrite dans un fichier :

```sh
KEO_CLE=<clé> python3 test_en_ligne.py https://keo-udvi-ebp-a2a.onrender.com
```

Test fonctionnel fait par l'auteur du code : ce n'est ni une validation clinique, ni une évaluation indépendante. Le statut `RÉEL NATIF` vaut pour le service tel que testé le 2026-12-16 ; il est à revérifier après chaque redéploiement.

## Ce qui reste

- Relecture de C3 par la référente clinique : `correctifs/2026-12-16-crise-v3/a-relire-referente.md`.
- Offre Free : mise en veille après 15 minutes sans requête, réveil en une minute environ ; pas pour la production.
- Données : le texte des requêtes transite par Render (région Frankfurt). Avant tout usage avec des données réelles : conditions du §13.2, et AIPD si le RGPD l'exige.
