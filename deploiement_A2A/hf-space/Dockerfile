# Space Hugging Face « keo-udvi-ebp-a2a » : même serveur A2A que deploiement_A2A/Dockerfile.
# Les 7 fichiers sources sont lus sur GitHub (dépôt public av974/KEO-UDVI-EBP-ARCHIVE) au
# commit en service sur Render le 2026-12-22. Leurs empreintes SHA-256 sont
# vérifiées (fichier SHA256SUMS) : la construction échoue si un seul fichier diffère.
FROM python:3.15-slim
ENV PYTHONDONTWRITEBYTECODE=1 PYTHONUNBUFFERED=1 PORT=8080 KEO_REQUIRE_AUTH=1
ARG KEO_DEPOT=https://raw.githubusercontent.com/av974/KEO-UDVI-EBP-ARCHIVE
ARG KEO_COMMIT=470263f6c940caaf24739c5109b53dd895b053b7
WORKDIR /app
RUN apt-get update && apt-get install -y --no-install-recommends nodejs curl ca-certificates \
 && rm -rf /var/lib/apt/lists/*
# Hugging Face lance le conteneur avec l'identifiant 1000.
RUN useradd --create-home --uid 1000 keo
COPY SHA256SUMS ./
RUN set -eu; \
    for f in $(awk '{print $2}' SHA256SUMS); do \
      mkdir -p "$(dirname "$f")"; \
      curl -fsSL --retry 3 -o "$f" "$KEO_DEPOT/$KEO_COMMIT/$f"; \
    done; \
    sha256sum -c SHA256SUMS
RUN pip install --no-cache-dir -r deploiement_A2A/requirements.txt
WORKDIR /app/deploiement_A2A
USER keo
EXPOSE 8080
CMD ["sh", "-c", "uvicorn server:app --host 0.0.0.0 --port ${PORT} --proxy-headers --forwarded-allow-ips=${FORWARDED_ALLOW_IPS:-127.0.0.1}"]
