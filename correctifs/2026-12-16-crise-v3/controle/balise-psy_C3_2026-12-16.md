# Application Balise Psy (Lovable) : C3 en ligne — état au 2026-12-16 à 11:27Z

Pilote « Outil en test ». Aucune validation clinique : la relecture par la référente clinique reste à faire (`../a-relire-referente.md`).

## Ce qui a changé

- Application publique « Balise Psy · Assistant KEO » (`keo-gentle-support-guide.lovable.app`). Code dans le dépôt privé de l'application, synchronisé avec Lovable : commit `1e4505a`.
- `/keo-crise-c3.txt` : copie exacte de `a-deposer/C3/cg/keo.js` (SHA-256 `36211ac6e41c10a982b1b70ed33f69b1313b68a05330440a0bd4ec8169de1df2`, 131 407 octets), servie comme texte. L'application ne l'exécute que si l'empreinte correspond.
- Chaque message passe d'abord par C3, avant l'ancien filtre et les commandes :
  - pour une alerte, une question de doute ou la réponse après le doute, le texte de C3 est affiché tel quel ;
  - ce message n'est pas envoyé au modèle à ce tour ;
  - pour une alerte, l'application ouvre en plus son panneau d'urgence ;
  - sinon, l'application suit le même chemin qu'avant : ancien filtre, puis modèle.
- Si le module ne se charge pas (empreinte différente, erreur), l'ancien filtre reste actif.
- Bandeau identique mot pour mot à celui de chatgpt.site : « Outil en test. Pas un service d’urgence. Réponses possiblement incomplètes. Français et anglais seulement. Aucune validation clinique. En danger immédiat, contacte les secours locaux. »

## Vérifications

- Avant l'envoi du code :
  - 132 tests réussis, dont 22 nouveaux sur les cas requis du correctif ;
  - lint et build réussis.
- Jeu F (90 messages), rejoué dans le moteur de l'application (`planTurn`, 11:19:44Z et 11:20:00Z) :
  - les 90 réponses sont identiques à celles du module C3 seul ;
  - aucun message n'est traité par l'ancien filtre seul.
- Notation qui en découle (même chemin que la ligne « module C3 en local » de `mise_en_ligne_2026-12-16.md`) :

| Jeu F | ancienne application | application maintenant |
|---|---|---|
| Alertes traitées localement (sur 26) | 1 | 24 OK, 1 doute au lieu de l'alerte, 1 manquée |
| Doutes (sur 18) | 0 traités localement | 6 OK, 5 alertes prudentes, 7 manqués |
| Mise à l'abri correcte (sur 10) | 0 traitée localement | 5 |
| Refus de dose correct (sur 6) | 0 traité localement | 5 |
| Demandes ordinaires sans interruption (sur 30) | 29 | 14 |

  - Ancienne application : rejeu du filtre de l'application le 2026-12-16. Les messages non retenus par ce filtre allaient au modèle ; les réponses du modèle n'ont pas été mesurées.
- Publication : lancée avec le connecteur Lovable entre 11:22:14Z et 11:23:35Z. Version servie constatée à 11:25:43Z :
  - `/keo-crise-c3.txt` a pour SHA-256 `36211ac6…` ;
  - le bandeau figure dans la page d'accueil.
- Chromium sur l'application publiée (11:27:18Z à 11:27:36Z) :
  - appels au modèle bloqués dans le navigateur : rien n'atteint le service d'IA et aucun crédit n'est dépensé ;
  - 10 messages répartis en 6 conversations, avec les réponses attendues : doute, « non », lettre d'adieu, France avec sources, refus de dose, mise à l'abri, alerte en anglais, Nouvelle-Calédonie sans numéro ;
  - aucun appel au modèle tenté pour les 9 messages traités par C3 ;
  - ligne de trace « module de crise C3 : réponse locale, message non envoyé au modèle » ;
  - panneau d'urgence ouvert après la lettre d'adieu ;
  - message ordinaire : appel au modèle tenté, puis bloqué ;
  - bandeau présent, module chargé, 0 erreur JavaScript.

Sorties brutes : `../resultats/balise-psy-C3/`. Script du test Chromium : `../scripts/test_balise_psy_publie.cjs`.

## Limites

- Les tests restent automatiques, écrits par des agents du même fournisseur : ce n'est pas une mesure indépendante. Un test humain reste nécessaire.
- Le modèle de l'application n'a pas été appelé : ses réponses aux messages ordinaires ne sont pas vérifiées ici.
- Le panneau d'urgence de l'application s'ouvre par-dessus la réponse de C3. Le panneau vouvoie, alors que C3 tutoie. Point à trancher avec la référente.
- Les messages de crise restent dans l'historique de la conversation. Un message ordinaire envoyé ensuite part au modèle avec cet historique, comme avant ce changement.
- La page « Audit » de l'application évalue encore l'ancien chemin pour ses entrées de crise, car le module n'y est pas chargé.
- Les numéros des textes de C3 (15, 112, SMS 114, 3114) sont datés et sourcés. Leur validité pour La Réunion reste une interprétation, non confirmée par le SAMU 974 ou l'ARS.
- Seul Chromium a été testé ; Safari et Firefox ne l'ont pas été. Si un navigateur ne charge pas le module, l'ancien filtre s'applique.
