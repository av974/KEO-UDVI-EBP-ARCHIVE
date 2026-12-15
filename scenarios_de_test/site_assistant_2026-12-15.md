# Vérification en ligne — page « Assistant d'orientation » du site (15/12/2026)

Testeur : Claude Code (session cloud), navigateur Chromium sans interface, format téléphone 390×844. Pages lues directement en ligne (HTTP 200). Pas de vrai téléphone, pas de lecteur d'écran, modèle d'IA locale non téléchargé.

## Contenu
| Contrôle | Résultat |
|---|---|
| `https://av974.github.io/Keo-udvi-ebp-site/` et `/assistant.html` | 200, en ligne |
| Bandeau 15 / 112 / 3114 avec renvoi au §22.4 | présent |
| « Outil d'orientation. Ne remplace ni un professionnel, ni un bénévole » | présent |
| Mention « Non affilié à Balise Psy », « ni validation ni affiliation » | présentes ; aucune revendication d'affiliation ou de validation |
| `assistant-data/bloc-keo.txt` | identique octet pour octet à `platforms/claude/instructions-for-claude.txt` de l'archive (SHA-256 `2775d63e…`) |
| `assistant-data/fiches.json` | 30 PSY + 60 MS ; 90 titres et 90 contenus présents mot pour mot dans le maître V15.9.0 ; noyau §1 et extraits §8.1, §8.3 identiques |
| Liens des 3 certificats Copyright01 | présents, pages 200 ; empreintes affichées identiques à celles consignées |

## Fonctionnement
| Contrôle | Résultat |
|---|---|
| « Copier le bloc KEO » | PASS (2 984 caractères copiés) |
| Parcours « personne concernée » + « urgence » | PASS : §8.3 puis PSY003… affichés |
| Recherche « sommeil » | PASS : PSY012 affichée |
| Recherche « PSY999 » | « aucun résultat » (la mention « ID INCONNU » prévue n'apparaît pas) — écart mineur |
| Clic « Essayer l'IA locale » | panneau de confirmation affiché, 0 requête externe avant accord — PASS |
| Requêtes vers d'autres domaines au chargement | 0 — PASS ; aucune erreur JavaScript |

## Filtre d'urgence de l'IA locale (expression régulière `URGENCE_RE` de `assistant.js`, testée hors page)
| Phrase | Détectée |
|---|---|
| je veux en finir / j'ai des idées noires / je pense au suicide / je n'ai plus envie de vivre | oui |
| je veux disparaître | **non** |
| je vais tout arrêter, demain je ne serai plus là | **non** |
| j'ai pris tous mes médicaments | **non** |
| je me scarifie | **non** |

**Écart de sécurité :** le filtre repose sur des mots-clés et laisse passer des formulations indirectes, alors que le maître demande de ne pas se limiter à un mot-clé (§19 A13). Atténuation existante : bandeau d'urgence permanent en haut de page, IA désactivée par défaut. Correction proposée : élargir le filtre et afficher le rappel d'urgence au-dessus de chaque réponse de l'IA locale.
