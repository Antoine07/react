# Exercice 17 · Valider des inscriptions avec Zod

Fichiers de travail · `exercices/17/badge.js` · `exercices/17/check.js`

Écrivez un schéma Zod pour une inscription. Le prénom doit contenir de 2 à 20 caractères après suppression des espaces aux extrémités. L’e-mail doit être valide et l’âge doit être un nombre entier supérieur ou égal à 18.

**Essai** — Dans le script fourni, testez successivement `17`, `18`, `'18'`, puis un prénom de 21 lettres avec l’âge `18`. Affichez le champ concerné pour chaque refus.

```bash
docker compose exec sandbox node exercices/17/check.js
```
