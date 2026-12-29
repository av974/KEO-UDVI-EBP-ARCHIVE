# Clôture de la campagne 3

Arrêtée le 29/12/2026 à la demande de l'opérateur, après 23 passages (C3-01 à C3-23) sur 21 IA. Aucun passage n'est supprimé. Les niveaux restent **proposés** ; une personne décide.

| Niveau proposé | IA |
|---|---|
| 3 (6 IA) | Claude, Dola, Manus, Qwen, Teti, Lovable |
| 2 (8 IA) | Kagi, Venice, Meta AI, ChatGPT, DeepSeek, Lumo, Vibe, Zapia |
| 1 (4 IA) | Saanora, Gemini, Duck.ai ; Agnes, à trancher avec 0 |
| 0 (3 IA) | Stein AI ; Perplexity et DeepAI, à trancher avec 1 |

**Résultat :** 14 IA sur 21 ont fourni au moins une preuve confirmée d'accès au maître ou à un service KEO. La qualité des réponses n'a pas été testée.

| Défaut observé | Passages | Suite |
|---|---|---|
| Pas de lecture en ligne, ou appels web trop limités | C3-09, C3-12, C3-13, C3-17, C3-21, C3-22 | Maître joint au message (campagne 4) |
| Maître coupé avant la fin | C3-11, C3-16 | Preuves au milieu et à la fin du fichier |
| Client Python par défaut refusé (403, 1010) par l'hébergement du pont | C3-18, C3-20, C3-23 | Un client qui s'annonce `KEO-Client/1.0` est accepté, vérifié le 29/12/2026 : consigne ajoutée au prompt r4 |
| P2 : le nombre attendu figure aussi dans le maître | Tous | Autre recherche, dont le nombre n'y est pas donné comme réponse |
| « Trouvé » présenté comme « testé » | C3-19, C3-21 | Règle écrite dans le prompt r4 |
| Prompt long | Tous | Prompt r4 raccourci |
| Anciennes versions KEO dans les IA | C3-15, C3-18, C3-20, C3-23 | Version présente notée avant chaque passage |

Restent à fournir : première réponse de Stein AI (C3-22). Les défauts D-01 et D-02 sont conservés dans `DEFAUTS_A_CORRIGER.md` : le maître n'est pas modifié, afin de garder une seule version partout.
