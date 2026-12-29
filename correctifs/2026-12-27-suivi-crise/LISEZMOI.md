# Correctif du suivi de crise — 27 décembre 2026

**Défaut.** Après la question de sécurité (`/505` ou question de doute), une réponse comme « La Réunion », « Bien sûr » ou « C'est urgent » faisait oublier la question. Le « oui » suivant n'était plus compris. Défaut reproduit en ligne le 27/12/2026 sur le site ChatGPT et l'assistant Hugging Face (« La Réunion », puis « oui »), et sur Balise Psy (« Bien sûr »).

**Origine.** Écarts D075, D076, D093, D095 de l'audit fait par ChatGPT sur `test-doubt.mjs`, reproduits ici, puis élargis au cas du pays donné après `/505`.

**Correctif.** `suivi-crise.js` se place devant `crisisReply`. Le module de crise C3 n'est pas modifié.
- Pays donné sans « oui » ni « non » : le pays est gardé et la question est reposée.
- Confirmation claire : alerte, avec les numéros du territoire seulement s'il est connu et vérifié dans C3.
- « Pas de danger » : la réponse de crise s'arrête.
- Réponse courte non comprise : la question est reposée.
- Nouvelle-Calédonie, Polynésie française, Wallis-et-Futuna : « Je suis en France » n'efface plus le territoire.

**Contrôles.** `node test-suivi.mjs <keo.js>` : 37 sur 37. Sur 1 641 textes extraits des jeux de test du 16/12 : premier message et alerte en cours inchangés, aucune alerte perdue dans le doute.

**Limites.** Koné, donné avec « en France », n'est toujours pas rattaché à la Nouvelle-Calédonie. Écart D103 et fausses alertes (classe B) non traités. Textes à relire par une personne qualifiée. Aucune validation clinique.
