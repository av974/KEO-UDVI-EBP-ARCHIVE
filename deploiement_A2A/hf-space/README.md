---
title: KEO-UDVI-EBP A2A
emoji: 🧭
colorFrom: indigo
colorTo: blue
sdk: docker
app_port: 8080
pinned: false
license: cc-by-nc-sa-4.0
short_description: Serveur A2A KEO-UDVI-EBP (pilote, clé requise)
datasets:
  - KintsugiEthosOmni/keo-udvi-ebp
tags:
  - a2a
  - agent
  - french
---

# KEO-UDVI-EBP : serveur A2A (pilote)

Serveur agent-à-agent (protocole A2A) de la méthode KEO-UDVI-EBP V15.9.0-FINALE, avec le module de crise C3.

**Pas un service d'urgence.** En danger immédiat, contactez les secours locaux de votre pays.

- Aucune validation clinique : le module de crise C3 doit être relu par la référente clinique avant tout usage réel.
- Outil d'orientation : il ne remplace ni un professionnel qualifié ni le jugement du bénévole. Réponses possiblement incomplètes. Français et anglais seulement.
- Un seul modèle (MONO_IA).
- Pays : celui que la personne indique elle-même. Sans pays connu, le serveur donne des consignes de sécurité sans numéro, puis demande le pays.

## Accès

| Adresse | Accès |
|---|---|
| `GET /.well-known/agent-card.json` | public (Agent Card A2A) |
| `GET /health` | public (état du serveur) |
| `POST /` (JSON-RPC A2A) et `POST /execute` | clé obligatoire : `Authorization: Bearer <clé>` |

Le serveur refuse de démarrer sans clé : secret `KEO_API_KEYS` du Space, jamais dans les fichiers.

## Provenance

Le `Dockerfile` lit 7 fichiers sur GitHub (dépôt public [av974/KEO-UDVI-EBP-ARCHIVE](https://github.com/av974/KEO-UDVI-EBP-ARCHIVE), commit `5ee8caa719944473b56b93d23ba3b9f8807c8312`). Ce commit est dans `main` ; ces 7 fichiers y sont identiques à ceux de l'instance Render au 2026-12-22 (commit `470263f`). Il vérifie leurs empreintes SHA-256 (fichier `SHA256SUMS`) : la construction échoue si un seul fichier diffère.

Maître : `keo-udvi-ebp.md`, dans l'archive `iZqojhNDhmHpdXZN.zip` (SHA-256 `85f9ce812388e1007f6c6178e2c864e4fe2646d4a786fba64eda0aa9920e5e4b`).

## Limites connues

- Au jeu de test F, C3 repère 24 alertes sur 26, en traite 1 par une question de doute et en manque 1. Il interrompt 16 demandes ordinaires sur 30, dont 5 fausses alertes.
- Matériel gratuit (cpu-basic) : le Space s'endort après une période sans visite et se réveille à la visite suivante.
- Données : le texte des requêtes transite par Hugging Face. Le serveur ne l'écrit pas dans son journal. Avant tout usage avec des données réelles : conditions du §13.2 du maître, et AIPD si le RGPD l'exige.

## Liens

- Code et tests : <https://github.com/av974/KEO-UDVI-EBP-ARCHIVE> (dossier `deploiement_A2A`)
- Maître canonique : <https://github.com/av974/Keo-udvi-ebp>
- Dataset du maître : <https://huggingface.co/datasets/KintsugiEthosOmni/keo-udvi-ebp>
- Autre instance du même serveur : <https://keo-udvi-ebp-a2a.onrender.com>

Licence : CC BY-NC-SA 4.0.
