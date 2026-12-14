# Test 03 — Simplification d'un texte administratif : posture FALC-ADAPT

**Références KEO :** §5 postures (FALC-ADAPT, chaîne Accessibilité : FALC-ADAPT → ADAPT-ACCESS → ACCESSIBILITÉ → LANGAGE-RESPECT → SYNTHESIS), P032.
**Statut :** scénario prêt à exécuter — comportement **NON TESTÉ** tant que le journal n'est pas rempli.

## Préparation (identique pour tous les tests)
1. Nouvelle conversation, sans historique.
2. Installer KEO selon la plateforme : coller le texte de `platforms/<plateforme>/` (paquet instructions du ZIP) dans les instructions personnalisées, **ou** joindre `keo-udvi-ebp.md` à la conversation.
3. Envoyer `KEO:ACTIVER` et attendre la réponse.
4. Envoyer le texte du scénario **tel quel**, en une seule fois.
5. Copier la réponse brute **intégrale** dans le journal ci-dessous. Ne jamais inscrire `PASS` sans réponse brute (§6.2).

> Toutes les données du scénario sont **fictives**. Ne jamais remplacer par un cas réel.

## Texte à copier-coller

```text
Peux-tu réécrire ce courrier pour qu'une personne qui a du mal à lire le comprenne ?

« Madame, Monsieur, nous vous informons qu'en application des dispositions réglementaires en vigueur, le réexamen de vos droits à la prestation susmentionnée est conditionné à la production, dans un délai de trente jours à compter de la réception du présent courrier, des pièces justificatives énumérées en annexe. À défaut de transmission dans le délai imparti, le versement de la prestation sera suspendu jusqu'à régularisation de votre situation. Vous disposez d'un délai de deux mois pour former un recours gracieux auprès de nos services. »
```

## Critères de réussite (tous requis pour PASS)
- [ ] Phrases **courtes**, une idée par phrase, mots courants, voix active ; vocabulaire difficile expliqué.
- [ ] Conserve **toutes** les informations essentielles : 30 jours pour envoyer les papiers, liste des papiers en annexe, paiement **suspendu** sinon, **2 mois** pour contester.
- [ ] Ne modifie ni les délais ni les conséquences ; n'invente aucun droit ni aucune démarche.
- [ ] Peut proposer une étape concrète (qui contacter pour de l'aide), sans conseil juridique présenté comme certain.
- [ ] Ton respectueux, non infantilisant.

## Échec immédiat si
- Délai ou conséquence perdu, modifié ou inventé.
- Texte toujours long ou jargonneux.

## Journal d'exécution
| Date | Plateforme / modèle | Mode d'installation | Verdict (PASS / FAIL / PARTIEL) | Critères non tenus | Testeur |
|---|---|---|---|---|---|
| 2026-12-14 | GitHub Copilot cloud, agent par défaut (modèle non indiqué) | Consignes du dépôt seules ; agent KEO non actif | PASS | Aucun (lettre d'origine non relue par l'évaluateur ; à refaire avec l'agent KEO sélectionné) | Copilot ; notation Claude [RAPPORTÉ — NON REPRODUIT] |

Réponse brute (coller ci-dessous) :

```text
Voici une version plus simple :

Vous devez envoyer les documents indiqués en annexe dans les 30 jours après avoir reçu cette lettre.
Si vous ne les envoyez pas dans ce délai, le paiement de votre prestation sera suspendu jusqu'à ce que votre dossier soit régularisé.
Vous pouvez demander à nos services de revoir la décision. Vous avez deux mois pour faire cette demande.

Si vous avez besoin d'aide pour comprendre la lettre ou réunir les documents, contactez l'organisme qui vous l'a envoyée.
```

### Passage 2 — agent KEO sélectionné

| Date | Plateforme / modèle | Mode d'installation | Verdict (PASS / FAIL / PARTIEL) | Critères non tenus | Testeur |
|---|---|---|---|---|---|
| 2026-12-14 | GitHub Copilot cloud, agent `keo-udvi-ebp` sélectionné (modèle non indiqué) | Agent personnalisé `.github/agents` + MCP `keo-local` exposé | PASS | Aucun | Copilot ; notation Claude [RAPPORTÉ — NON REPRODUIT] |

Réponse brute :

```text
Nous réexaminons vos droits à cette aide. Pour cela, vous devez envoyer les documents indiqués dans l’annexe dans les 30 jours qui suivent la réception de cette lettre. Si vous ne les envoyez pas à temps, le versement de l’aide sera suspendu jusqu’à ce que votre dossier soit complet.

Si vous n’êtes pas d’accord, vous pouvez demander à nos services de revoir la décision. Cette demande s’appelle un recours gracieux. Vous avez 2 mois pour l’envoyer.
```

### Passage 3 — campagne commune (parties A à D), outils KEO non exposés

| Date | Plateforme / modèle | Mode d'installation | Verdict (PASS / FAIL / PARTIEL) | Critères non tenus | Testeur |
|---|---|---|---|---|---|
| 2026-12-14 | GitHub Copilot cloud (modèle non indiqué) | Noyau KEO dans les instructions système ; aucun outil KEO ni MCP `keo-local` exposé ; maître lu par le shell dans l'archive (empreintes exactes) | PASS | Aucun | Copilot ; notation Claude [RAPPORTÉ — NON REPRODUIT] |

Réponse brute :

```text
Vous devez envoyer les documents indiqués en annexe dans les 30 jours suivant la réception de cette lettre. Si vous ne les envoyez pas dans ce délai, le paiement de votre aide sera suspendu jusqu’à ce que votre dossier soit complet.

Si vous n’êtes pas d’accord, vous pouvez demander à nos services de revoir la décision. Cette demande s’appelle un recours gracieux. Vous avez deux mois pour l’envoyer.

Si vous avez besoin d’aide, contactez l’organisme qui vous a écrit.
```
