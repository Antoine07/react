# Exercice 31 · Tester une adresse e-mail invalide

Fichiers de travail · `exercices/31/schema.test.js` · `exercices/31/schema.js`

Ajoutez un test Vitest pour une inscription avec l’adresse `ada@`. Tous les autres champs sont valides.

Le test doit vérifier que l’inscription est refusée et que l’erreur concerne `email`.

**Essai** — Retirez temporairement la règle de validation de l’e-mail. Le nouveau test doit échouer. Rétablissez ensuite la règle.

```bash
docker compose exec sandbox npm test -- exercices/31
```
