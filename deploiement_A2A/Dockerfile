# Gabarit d'image pour le futur serveur A2A KEO-UDVI-EBP.
# STATUT : GABARIT — aucun serveur A2A n'est implémenté. Le fichier server.py est à écrire
# (voir livrables_finaux/A2A_ET_CLOUD_SETUP.md, partie 2) avant toute construction utile.
# Aucune clé, jeton ni secret dans l'image : les fournir par variables d'environnement au déploiement.
FROM python:3.13-slim

ENV PYTHONDONTWRITEBYTECODE=1 \
    PYTHONUNBUFFERED=1 \
    PORT=8080

WORKDIR /app

# Utilisateur non privilégié (moindre privilège).
RUN useradd --create-home --uid 10001 keo

COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

# server.py doit exposer une application ASGI nommée « app » et servir l'Agent Card
# à /.well-known/agent-card.json (convention A2A rapportée, à revérifier au déploiement).
COPY server.py agent-card.json ./

USER keo
EXPOSE 8080

CMD ["sh", "-c", "uvicorn server:app --host 0.0.0.0 --port ${PORT}"]
