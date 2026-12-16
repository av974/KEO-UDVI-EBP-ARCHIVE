# Image du serveur A2A KEO-UDVI-EBP (prototype).
# À construire depuis la RACINE du dépôt (le serveur MCP, le ZIP d'archive et le module de crise C3 sont nécessaires) :
#   docker build -f deploiement_A2A/Dockerfile -t keo-a2a .
#   docker run --rm -p 127.0.0.1:8080:8080 -e KEO_API_KEYS=<clé> keo-a2a
# L'image exige une clé d'accès (KEO_REQUIRE_AUTH=1) : sans KEO_API_KEYS, elle refuse de démarrer.
# Clés et jetons passés à l'exécution (-e ou gestionnaire de secrets de l'hébergeur), jamais dans l'image.
# HTTPS : à assurer par l'hébergeur ou un proxy inverse placé devant le conteneur.
# Adresse publique de l'Agent Card : KEO_A2A_URL, sinon celle de l'hébergeur (RENDER_EXTERNAL_URL, HF_SPACE_HOST).
FROM python:3.15-slim

ENV PYTHONDONTWRITEBYTECODE=1 \
    PYTHONUNBUFFERED=1 \
    PORT=8080 \
    KEO_REQUIRE_AUTH=1

WORKDIR /app

# Node.js : exécute le module de crise C3 (JavaScript) par le pont crise_c3.mjs.
RUN apt-get update \
    && apt-get install -y --no-install-recommends nodejs \
    && rm -rf /var/lib/apt/lists/*

# Utilisateur non privilégié (moindre privilège).
RUN useradd --create-home --uid 10001 keo

COPY deploiement_A2A/requirements.txt deploiement_A2A/requirements.txt
RUN pip install --no-cache-dir -r deploiement_A2A/requirements.txt

# Source unique : le ZIP d'archive (aucune extraction) et le serveur MCP qui le lit.
COPY iZqojhNDhmHpdXZN.zip ./
COPY .github/keo-mcp/keo_mcp_server.py .github/keo-mcp/keo_mcp_server.py
# Module de crise C3, copié sans modification (empreinte vérifiée par l'orchestrateur au démarrage).
COPY correctifs/2026-12-16-crise-v3/a-deposer/C3/cg/keo.js correctifs/2026-12-16-crise-v3/a-deposer/C3/cg/keo.js
COPY deploiement_A2A/orchestrator.py deploiement_A2A/server.py deploiement_A2A/crise_c3.mjs deploiement_A2A/

WORKDIR /app/deploiement_A2A
USER keo
EXPOSE 8080

CMD ["sh", "-c", "uvicorn server:app --host 0.0.0.0 --port ${PORT} --proxy-headers --forwarded-allow-ips=${FORWARDED_ALLOW_IPS:-127.0.0.1}"]
