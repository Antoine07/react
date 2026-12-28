# Exercice 32 · Tester la limite de cinq validations

Fichiers de travail · `exercices/32/counter.test.jsx` · `exercices/32/Counter.jsx`

Ajoutez un test qui vérifie qu’à 5 / 5, le bouton « Valider pour Ada » est désactivé et qu’un clic ne déclenche aucun appel à `increment`.

Conservez le test existant à 4 / 5.

**Essai** — Décalez temporairement le plafond à 6 dans le composant. Votre nouveau test doit échouer. Rétablissez ensuite le plafond à 5.

```bash
docker compose exec sandbox npm test -- exercices/32
```
