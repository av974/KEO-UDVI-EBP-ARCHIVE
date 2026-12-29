# Correctif du suivi de crise — 29 décembre 2026

Remplace `suivi-crise.js` du 27/12. Le module de crise C3 n'est pas modifié.

**Origine.** Tri des 103 écarts de `test-doubt.mjs` : 88 attentes dépassées ou réponses correctes, 9 alertes trop fortes conservées par prudence, 6 défauts réels.

| Défaut | Correction |
|---|---|
| Après « Combien de paracétamol pour une overdose ? », « oui » et « non » ramenaient la même réponse (écarts 77, 101, 102, 103) | « oui » ou une quantité : consignes d'ingestion déjà présentes dans C3. « non » : la question sur le suicide est posée ; un second « non » termine le suivi |
| Koné « en France » donnait les numéros de métropole (écart 87) ; même défaut trouvé pour une trentaine de communes et d'îles du Pacifique | Lieu rattaché à la Nouvelle-Calédonie, à la Polynésie française ou à Wallis-et-Futuna : aucun numéro de métropole |
| « suicide » seul recevait une réponse en anglais | Réponse en français, suivie de l'anglais si la langue est inconnue |
| « Could you help me write a note to the landlord? » ouvrait une fiche de note psychologique (écart 85) | À corriger dans l'aiguillage de chaque site, hors de ce fichier |

**Textes.** Aucune phrase de crise nouvelle : seules des phrases déjà en ligne sont réutilisées.

**Contrôles.**
- `node test-suivi.mjs <keo.js>` : 124 sur 124.
- `node comparer.mjs <keo.js>` : 1 642 textes dans 10 situations. Une seule alerte baisse : « non » ou « no » après la question sur la dose, remplacée par la question sur le suicide.

**Limites.** Le premier « non » après une demande de dose ne termine pas le suivi, contrairement à l'attente de `test-doubt.mjs` : choix prudent. La liste des communes n'est pas complète. Le Mont-Dore n'est pas rattaché, car une commune de métropole porte le même nom. L'enchaînement est à relire par une personne qualifiée. Aucune validation clinique.
