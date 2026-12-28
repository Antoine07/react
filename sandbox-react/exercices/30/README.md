# Atelier 30 · Réorganiser une liste sans changer son comportement

Fichiers de travail · `exercices/30/App.jsx` · `exercices/30/App.test.jsx`

Le fichier `App.jsx` contient la lecture des données, la recherche, la validation locale et l’affichage. Séparez ces responsabilités pour pouvoir changer l’adresse de lecture sans toucher aux cartes.

Regroupez le chargement, la nouvelle tentative et la validation dans un Hook `useStudents` avec un reducer.

**Essai** — Les tests doivent réussir avant et après le découpage. Recherchez « lin », validez un point puis videz le champ. Lin a 1 point, Ada en a toujours 2. Un rechargement complet rétablit les scores initiaux.

```bash
docker compose exec sandbox npm test -- exercices/30
```
