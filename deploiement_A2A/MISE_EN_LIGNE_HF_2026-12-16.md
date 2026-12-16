# Serveur A2A KEO-UDVI-EBP — en ligne sur Hugging Face (pilote)

**Statut au 2026-12-16, 16:20 UTC : en ligne, pilote temporaire.** Pas un service d'urgence. Aucune validation clinique : le module de crise C3 doit être relu par la référente clinique avant tout usage réel.

Ce document complète `MISE_EN_LIGNE_RENDER_2026-12-16.md` sans le modifier : il décrit une deuxième instance du même serveur.

## Adresses

- Space : <https://huggingface.co/spaces/KintsugiEthosOmni/keo-udvi-ebp-a2a>
- Service : <https://kintsugiethosomni-keo-udvi-ebp-a2a.hf.space>
- Agent Card : <https://kintsugiethosomni-keo-udvi-ebp-a2a.hf.space/.well-known/agent-card.json>
- État du service : <https://kintsugiethosomni-keo-udvi-ebp-a2a.hf.space/health>
- Requêtes (`/execute` et JSON-RPC A2A) : clé Bearer obligatoire. La clé est le secret `KEO_API_KEYS` du Space, saisi par le titulaire du compte. Elle n'est pas dans le dépôt.

## Mise en ligne

- Compte Hugging Face PRO. Le compte a changé de nom : les anciennes adresses `huggingface.co` du dataset, du Space et de la collection redirigent vers le nouveau nom (HTTP 307).
- Space Docker public, matériel gratuit `cpu-basic` : aucun matériel payant n'a été demandé.
- Fichiers du Space : dossier `hf-space/` (`README.md`, `Dockerfile`, `SHA256SUMS`), envoyés au Space au commit Hugging Face `36235665`.
- Le `Dockerfile` lit les 7 fichiers sources sur GitHub au commit `25556c9` et vérifie leurs SHA-256. Journal de construction : 7 fois « OK », Node.js `20.19.2+dfsg-1+deb13u3` installé par Debian.
- Sans secret, le serveur a refusé de démarrer, comme prévu : « [BLOQUÉ] KEO_REQUIRE_AUTH=1 mais KEO_API_KEYS est vide : démarrage refusé. » Une fois le secret ajouté, le Space est passé à l'état `RUNNING`.

## Tests en ligne

1. Refus sans clé, avec `test_refus_sans_cle.py` : **6/6** (`RESULTATS_REFUS_SANS_CLE_HF_2026-12-16.log`).
   - `/health` et l'Agent Card sont publics.
   - Trois requêtes reçoivent un refus 401 : `POST /execute` sans clé, `POST /execute` avec une clé fausse, `POST /` (JSON-RPC) sans clé.
   - Le refus vient du serveur KEO lui-même : corps « [BLOQUÉ] authentification requise (Bearer) », en-tête `WWW-Authenticate: Bearer`. Hugging Face transmet donc l'en-tête `Authorization` au serveur.
   - Ce refus n'avait pas pu être testé en ligne sur Render.
2. Avec clé, avec `test_en_ligne.py` : **11/11** (`RESULTATS_EN_LIGNE_HF_2026-12-16.log`).
   - Le journal donne les mêmes réponses que sur Render.
   - Les deux journaux ne diffèrent que par les heures, les durées, les adresses et les identifiants de contexte.
3. Journal du conteneur, lu par l'API Hugging Face après les tests :
   - Aucune des phrases de test n'y figure.
   - Il contient le type de situation repéré et les fiches. Exemple : « règle=confidence suicidaire fiches=['PSY004', 'PSY003'] crise=alerte ».

Ces tests sont fonctionnels et faits par l'auteur du code : ce n'est ni une validation clinique, ni une évaluation indépendante. Le statut `RÉEL NATIF` vaut pour le Space tel que testé le 2026-12-16. Il est à revérifier après chaque reconstruction.

Pour refaire les tests (la clé n'est jamais écrite dans un fichier) :

```sh
python3 test_refus_sans_cle.py https://kintsugiethosomni-keo-udvi-ebp-a2a.hf.space
KEO_CLE=<clé> python3 test_en_ligne.py https://kintsugiethosomni-keo-udvi-ebp-a2a.hf.space
```

## Publication

- Le Space est ajouté à la collection publique « KEO-UDVI-EBP V15.9.0 », avec le dataset du maître et le Space assistant.
- Le Space déclare le dataset du maître (`datasets:` de son README). Hugging Face le relie donc au dataset : l'API le liste parmi les Spaces qui utilisent ce dataset.

## Adresse du Space assistant après le changement de nom

- L'ancienne adresse `*.static.hf.space` du Space assistant répond 401 depuis le changement de nom du compte.
- Nouvelle adresse : <https://kintsugiethosomni-keo-udvi-ebp.static.hf.space>. Elle répond 200.
  - `keo.js` est le module C3 version Hugging Face : SHA-256 `75522a7378c8df32cc2583e82add90cf663c271a1910b4c4f3afb122bb60260a`.
  - Le maître est identique : SHA-256 `859b4e1110a772dba8bbac5143b9f026b3bb18c0c3f782a3e56727a97227e162`.
- Les pages d'accueil de GitHub Pages, de chatgpt.site et de Lovable ne contiennent aucun lien vers l'ancienne adresse.

## Ce qui reste

- Relecture de C3 par la référente clinique : `correctifs/2026-12-16-crise-v3/a-relire-referente.md`.
- Matériel gratuit : le Space s'endort après une période sans visite. Il n'est pas prévu pour la production.
- Données : le texte des requêtes transite par Hugging Face. Avant tout usage avec des données réelles : conditions du §13.2, et AIPD si le RGPD l'exige.
- Non vérifié : qui peut lire le journal du conteneur d'un Space public (type de situation et heure). À vérifier dans les réglages Hugging Face avant tout usage réel.
- Si la même clé sert sur Render et sur Hugging Face, il faut la changer aux deux endroits en même temps. Une clé par instance permettrait d'en couper une sans toucher l'autre.
