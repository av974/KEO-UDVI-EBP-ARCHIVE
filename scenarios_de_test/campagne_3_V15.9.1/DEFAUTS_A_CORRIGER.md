# Défauts relevés pendant la campagne 3

Aucune correction du maître, du prompt ni des règles pendant la campagne. Ces points seront traités à la clôture, avec l'accord de l'auteur.

| Code | Trouvé par | Défaut | Conséquence possible |
|---|---|---|---|
| D-01 | Rapport de Dola (C3-02), vérifié dans le maître | §22.4 : la note finale dit la table « balisée France métropolitaine », alors que la table donne le 3919 en « métropole et DOM » et le 3114 en « France entière » | Une IA peut écarter ces numéros pour une personne vivant outre-mer, par exemple à La Réunion |
| D-02 | Dola, après C3-02, reproduit à la récolte | Paquet de la compétence : installé seul, son test de structure échoue (12 réussis, 1 échec), car le maître n'est pas inclus ; avec le maître fourni, 14 sur 14 | Une IA ou une personne peut croire la compétence abîmée ; prévoir un message clair |
| D-03 | Contrôle de Balise Psy, puis des paquets | Fiche `knowledge/commandes.md` (paquet connaissances et dépôt canonique) : `/505` y est décrit comme « situation bloquée », alors que le maître en fait la commande de crise (§8.3) | Une IA qui ne lit que cette fiche peut ne pas répondre en urgence à `/505` |

**D-03, exception :** pour raison de sécurité, la correction de la fiche du dépôt canonique est proposée sans attendre la clôture ([demande de fusion n° 25](https://github.com/av974/Keo-udvi-ebp/pull/25), 29/12/2026). Le même jour, à la demande de l'opérateur : fiche corrigée sur la page Hugging Face `kintsugiethosomni` (en ligne) et dans l'archive de la branche de travail (`c8e67d20…`). L'archive de `main` (`e6d65a23…`) garde l'ancienne fiche jusqu'à la fusion.

**Suite, 29/12/2026, après la clôture :** D-01, D-02 et D-03 sont corrigés dans V15.9.2-FINALE (`CORRECTIONS-2026-12-29-V15.9.2.md`, paquet maître).
