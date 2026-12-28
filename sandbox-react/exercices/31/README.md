# Exercice 31 · Tester le refus d’une adresse invalide

Fichiers de travail · `exercices/31/schema.test.js` · `exercices/31/schema.js`

Une plateforme reçoit des inscriptions avec « ada » à la place d’une adresse électronique. Vous voulez détecter une régression de cette règle avant la mise en ligne.

**Objectif** — Écrire un test Vitest qui isole la cause précise d’un refus de validation.

**Départ** — `schema.test.js` importe déjà le schéma et vérifie une inscription valide avec Ada, 18 ans et ada@example.org. Dans `schema.js`, la règle de format est appliquée au champ `email`.

1. Lancez la commande fournie. Repérez la valeur acceptée dans le test existant.
2. Changez uniquement l’adresse dans un nouvel essai. Utilisez « ada » et vérifiez le refus ainsi que le nom du champ en erreur.
3. Dans le schéma, retirez temporairement le contrôle du format de l’e-mail. Relancez le test, puis restaurez la règle et relancez-le.

**Vérification** — La bonne inscription reste acceptée. La mauvaise est refusée pour le champ `email`. Le test doit détecter le retrait de la règle et repasser après sa restauration.

**À rendre** — Le test et les résultats des lancements. Pourquoi commencer par une inscription valide ?

```bash
docker compose exec sandbox npm test -- exercices/31
```

## Indices

1. Une erreur sur l’âge suffirait-elle à faire passer un test trop général ?
2. Où Zod indique-t-il le chemin du champ refusé ?
