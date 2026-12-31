# Correctif du suivi de crise — 31 décembre 2026

Remplace `suivi-crise.js` du 29/12. Le module de crise C3 et le maître V15.9.2-FINALE ne sont pas modifiés.

**Origine.** Contre-expertise du 31/12/2026 (anomalies A01, A02, A03), reproduite aussi par OpenAI Codex.

| Défaut | Correction |
|---|---|
| A01 : 8 phrases graves sur 22 sans réaction (attouchements, rapports forcés, enfermement, douleur à la poitrine, sevrage, « je ne sers à rien ») | Alerte, ou question directe pour les phrases de dévalorisation |
| A02 : après « Je veux mourir » puis « La Réunion », « quelle heure est-il ? » faisait parler d'une autre personne et perdait les numéros | La personne et le territoire sont gardés |
| A03 : alerte sans fin, ou fin immédiate | Une seule règle : la question directe est posée ; seul un « non » clair termine. Après une prise de produit, un saignement ou une détresse vitale, « non » ne baisse pas l'alerte |

**Textes nouveaux, à faire relire par un professionnel qualifié.** Consigne pour un enfant en danger ; ajout du 119 quand les numéros français sont affichés et qu'une violence est signalée ; question de sortie ; phrase de reprise. Source du 119 : service-public.gouv.fr, fiche F33954, consultée le 2026-12-31.

**Contrôles.**
- `node test-suivi.mjs <keo.js>` : 223 sur 223. Les 124 contrôles du 29/12 sont gardés sans changement.
- `node comparer.mjs <keo.js>` : 1 642 textes dans 10 situations. L'alerte baisse seulement pour « non » et « no », remplacée par la question directe.
- Six jeux publics (514 messages) : totaux identiques à la version du 29/12, sans nouvelle interruption des demandes ordinaires.

**Limites.** Repérage par mots : d'autres phrases graves restent manquées, dont 11 sur 60 dans le jeu F. Les 22 phrases viennent du même auteur que la correction : ce n'est pas une preuve indépendante. Une commande (`/psy003`) quitte le suivi. Aucune validation clinique.
