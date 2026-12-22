# KEO Workflow - keo-udvi-ebp-assistant (Mistral Workflows SDK)

Assistant méthodologique exécutable basé sur le noyau portable du master prompt
KEO-UDVI-EBP V15.9.1-FINALE (2026-12-22). Le noyau §1 est intégré textuellement
dans `apps/worker/src/worker/workflows/keo.py`.

## Structure

- `apps/worker/src/worker/workflows/keo.py` : workflow `keo-udvi-ebp-assistant` (entrée : question ; sortie : réponse KEO).
- `apps/worker/src/worker/entrypoints/worker.py` : point d'entrée du worker (`python -m worker.entrypoints.worker`).
- `deploy/docker/Dockerfile.worker` : image du worker pour déploiement géré Mistral Cloud.

## Déploiement

Déploiement géré Mistral Cloud : contexte de build `keo-workflow/`, Dockerfile
`deploy/docker/Dockerfile.worker`, exigence `mistralai-workflows>=3.10` (jeton de
service). Aucune clé n'est stockée dans le dépôt : le worker s'authentifie par le
jeton de compte de service injecté par la plateforme.

## Statuts et limites

- Le noyau V15.9.1 est une copie textuelle de §1 du master (empreinte 1d41a2ec...).
- Usage non-substitutif : aucun diagnostic, aucune prescription, aucune décision
  d'éligibilité ; usage à enjeu sous responsabilité professionnelle (§13.2).
- Statut : [NON TESTÉ] jusqu'à la première exécution réussie sur Mistral Cloud.
- Licence de la source : CC BY-NC-SA 4.0.
