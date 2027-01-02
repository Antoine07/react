# Exercice 31A · Tester les nombres parfaits

Fichiers de travail · `exercices/31A/perfect.test.js` · `exercices/31A/perfect.js`

Écrivez les tests de `isPerfect(number)` avec Vitest, puis complétez la fonction pour les faire réussir.

Un entier positif est parfait s’il est égal à la somme de ses diviseurs positifs, lui-même exclu. Par exemple, 6 est parfait car 1 + 2 + 3 = 6.

**Essais** — Acceptez 6, 28 et 496. Refusez 1, 12 et 0. Vérifiez que vos tests détectent une fonction qui renvoie toujours `true`.

```bash
docker compose exec sandbox npm test -- exercices/31A
```
