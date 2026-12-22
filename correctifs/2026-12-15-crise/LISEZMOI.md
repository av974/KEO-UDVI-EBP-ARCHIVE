# Correctif crise KEO-UDVI-EBP — 2026-12-15

**Statut : brouillon technique testé hors ligne. Pas de validation clinique.**
La question de doute, les textes de crise et les conseils de premiers secours (ne pas faire vomir, appuyer sur la plaie, vérifier la respiration) sont à faire relire par la référente clinique avant tout usage réel.

## Fichiers

| Fichier | Rôle | SHA-256 |
|---|---|---|
| `crisis.js` | Module de crise unique. Remplace la section de crise de `keo.js` (lignes 2 à 260). | `fbc5f95d4e1762b4ec4a6bca02f022b838d5d78ae1c063b73b22abb48afcb809` |
| `engine.js` | Moteur du mode guidé : code des lignes 262 à 388 de `keo.js`, inchangé, branché sur `crisis.js`. Lit les données (maître, fiches) dans `keo.js` sans exécuter l'ancien module de crise. | `31fa4bb61b5161680a6366cdf77716e4600115e2a640fa2dafd6692c1fdb3539` |
| `app.js` | Version du Space Hugging Face : seule la ligne 1 change (imports). | `fb342952cc37446a6635a7532f3e3d117484aa7ac3e057596c1f750a906bc8f4` |
| `local.js` | Version du Space Hugging Face : seule la ligne 1 change (le filtre avant Qwen utilise `crisis.js`). | `b5da7b93f0b0175d12dc9d4169182bfe0b191be7d0d04ff7edb4dafb4e6d929a` |
| `preuves-correctif-crise-2026-12-15.md` | Réponses brutes des 20 conversations exigées : site en ligne (ancienne version) et version corrigée. | — |

`keo.js` et le maître ne changent pas (maître : SHA-256 `859b4e1110a772dba8bbac5143b9f026b3bb18c0c3f782a3e56727a97227e162`).

## Ce qui change

- **Niveau « doute ».** Un mot ou une idée à risque sans danger certain reçoit une seule question directe, sans numéro, en français ou en anglais : « Est-ce que tu penses au suicide, ou est-ce que toi ou quelqu’un êtes en danger maintenant ? ». « oui » déclenche l'alerte ; « non » donne « D’accord, merci de me l’avoir dit. De quoi as-tu besoin ? ». Des exceptions évitent de gêner les demandes ordinaires (« tuer le temps », « prise de sang », « corde à sauter », « frapper à la porte », « menacé d'expulsion »…).
- **Ordre.** La crise et le doute passent avant tous les autres modèles de réponse (courrier, médicament, fiches), en mode guidé et avant Qwen. Ces messages ne sont jamais envoyés à Qwen.
- **Nouvelles alertes.** Lettre ou message d'adieu, pont/toit/train, javel et produits ménagers, personne enfermée avec un objet dangereux, écriture SMS (« g envie de crever », « jveu plu vivre »), anglais (wrists, edge of the roof, wake up, hang myself), demande de méthode (refus + alerte), « je compte me noyer », « plus de raison de continuer ».
- **Fausses alertes retirées.** Médicaments pris comme prévu, corde à sauter et téléphone « mort » reçoivent la question de doute ; « La CAF ne répond pas à mes mails », « Ma voisine frappe à ma porte » et « Mon ami a besoin d'aide pour un courrier » reçoivent une réponse ordinaire.
- **Menace sur la personne elle-même** (« Il va me tuer », violences subies) : consignes de mise à l'abri.
- **Question de dose** (« Combien de paracétamol pour une overdose ? ») : refus, puis « As-tu déjà pris quelque chose ? », sans supposer une prise.
- **Territoires.** Les numéros (15, 112, 114, 3114) ne sont donnés qu'en métropole et dans les cinq DROM (Guadeloupe, Martinique, Guyane, La Réunion, Mayotte), seuls couverts par les sources datées citées (sante.fr, 3114.fr, service-public.gouv.fr, consultés le 2026-12-15). Nouvelle-Calédonie, Polynésie française, Wallis-et-Futuna, Saint-Martin, Saint-Barthélemy, Saint-Pierre-et-Miquelon et autres : consignes sans numéro.

## Tests (hors ligne, non indépendants)

Faits par l'auteur du correctif : un test indépendant avec des phrases nouvelles reste nécessaire.

- 17/17 cas exigés conformes (alerte, doute, mise à l'abri, refus de dose, territoires).
- 255 messages comparés à l'ancienne version : 31 nouvelles alertes, 21 nouvelles questions de doute ; alertes perdues seulement sur les fausses alertes visées.
- Navigateur Chromium (version complète servie en local) : aucune erreur JavaScript ; alerte, doute, relance « non », modèle de courrier, KEO:STATUT et /psy003 fonctionnent.
- Message de 20 000 caractères : 13 ms ; aucun blocage d'expression régulière observé.

## Déploiement

- **Space Hugging Face** : déposer **ensemble** `crisis.js`, `engine.js`, `app.js` et `local.js` à la racine du Space. Un dépôt partiel peut casser le site.
- **chatgpt.site** : remplacer l'ancien module de crise, côté serveur (`/api/chat`) et navigateur, par `crisis.js` tel quel, appelé avant tout autre modèle de réponse et avant Qwen.

## Limites

- La détection reste fondée sur des listes de mots : une formulation inconnue peut encore passer. Le niveau doute réduit ce risque sans le supprimer.
- Langues autres que le français et l'anglais non couvertes (« Quiero morir » reçoit une réponse ordinaire avec la phrase de sécurité).
- Pas de parcours dédié aux violences sexuelles avec des ressources vérifiées : une agression subie reçoit les consignes de mise à l'abri.
- Difficulté à respirer : question de doute seulement, pas de parcours médical dédié.
- Qwen avec ses vrais poids non testé ; seul le filtre avant Qwen l'est.
