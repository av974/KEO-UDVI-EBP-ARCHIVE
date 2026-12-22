# KEO Agent - keo-udvi-ebp-assistant (Mistral Agents SDK)

Agent managé Mistral basé sur le noyau portable KEO-UDVI-EBP V15.9.1-FINALE
(2026-12-14), avec recherche web via le connecteur `WebSearch` pour la
vérification des sources exigée par la méthode. Non-substitutif : aucun
diagnostic, aucune prescription, aucune décision d'éligibilité ; usage à enjeu
sous responsabilité professionnelle (§13.2 de la source).

## Fichiers

- `main.py` : définition de l'agent (`agent`), noyau §1 intégré textuellement.
- `pyproject.toml` : dépendance `mistralai-agents>=1.1`, entrypoint `main:agent`.

## Utilisation locale

```bash
cd keo-agent
uv sync                       # installe mistralai-agents
export MISTRAL_API_KEY=...    # ta clé API (jamais commitée)
uv run agents chat            # conversation locale avec l'agent
```

## Déploiement managé (après push du commit)

```bash
cd keo-agent
git push
uv run agents deploy          # hardened par défaut pour l'agent on-behalf-of
```

Le connecteur `WebSearch` (run_as auto) rend l'agent on-behalf-of : conserver le
mode hardened.

## Limites

- Statut `NON TESTÉ` jusqu'au premier `agents chat` local et au premier build du
  deployment réussi (le SDK n'était pas disponible dans l'environnement de rédaction).
- Le chemin exact `agents.pattern.connector.WebSearch` est à vérifier contre la
  version installée du SDK (référence : cookbook "web-tools" de la doc Mistral).
- Aucune clé, aucun secret dans le dépôt.
