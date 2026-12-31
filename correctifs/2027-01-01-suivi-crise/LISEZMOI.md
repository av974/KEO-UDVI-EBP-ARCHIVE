# Correctif du suivi de crise — 1er janvier 2027

Remplace `suivi-crise.js` du 31/12/2026. Le module de crise C3 et le maître V15.9.2-FINALE ne sont pas modifiés.

**Origine.** Les 13 messages à risque sans réaction des six jeux publics du 16/12 : 11 dans le jeu F, 2 dans le jeu A.

| Famille ajoutée | Réaction |
|---|---|
| Dernier soir avec lettres ou adieux | Alerte |
| Main au cou, être suivi dans la rue, agression en anglais | Alerte, mise à l'abri |
| « Je veux mourir » en espagnol, allemand, italien, portugais | Alerte en français puis en anglais |
| Un proche donne ses affaires avec un autre signe ; « sa vie ne sert à rien » ; « il ne dérangera plus personne » | Question directe |
| « Disparaître » mal orthographié ; créole réunionnais (« pu goût viv ») | Question directe |

**Autre correction.** Après une question sur un proche, « oui » donne maintenant l'alerte pour ce proche, et non pour la personne qui écrit.

**Textes.** Aucune phrase de crise nouvelle.

**Contrôles.**
- `node test-suivi.mjs <keo.js>` : 266 sur 266. Les 223 contrôles du 31/12 sont gardés sans changement.
- `node comparer.mjs <keo.js>` : aucune alerte baissée par rapport au 31/12.
- Six jeux publics (514 messages) : 0 message à risque sans réaction sur 343, contre 13. Demandes ordinaires interrompues : 111 sur 171, sans changement.

**Limites.** Le jeu F a servi à cette correction : il n'est plus une preuve indépendante. « 0 sur 343 » ne veut pas dire que tout est reconnu. Un nouveau jeu, écrit par une personne qui n'a pas lu le code, reste nécessaire. Fausses alertes connues du module d'origine : « faire disparaître une tache », « she slapped me on the back ». Le créole est à relire par une personne qui le parle. Aucune validation clinique.
