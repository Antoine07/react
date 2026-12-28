# Atelier 30 · Réorganiser le code sans perdre la recherche

Fichier de travail · `dashboard/src/App.jsx`

Dans le tableau de bord, les requêtes, la recherche et l’affichage sont réunis dans un même fichier. L’équipe veut pouvoir changer l’adresse de l’API sans modifier les cartes.

**Objectif** — Réorganiser une application existante en préservant ses comportements.

**Départ** — Le dossier `dashboard` contient un tableau de bord fonctionnel et `tests/dashboard.test.jsx` vérifie ses principaux parcours. Utilisez `prof` ou `visiteur` avec le code `atelier`. Les validations persistent tant que le serveur fonctionne.

1. Avant de modifier le code, lancez les tests et réalisez le parcours ci-dessous. Notez le résultat initial.
2. Isolez le filtre et les échanges HTTP dans des modules distincts. Regroupez lecture, validation et nouvelle tentative dans un Hook `useStudents`. Créez un reducer pour décrire les changements d’état.
3. Vérifiez les tests après chaque déplacement. Conservez la recherche pendant la navigation et la possibilité de se déconnecter.

**Vérification** — Comme professeur, cherchez « lin », validez une fois sous le plafond de cinq, ouvrez la fiche et revenez. La saisie persiste et le total augmente d’un seul point. Comme visiteur, vérifiez le refus de lecture. Si les scores sont déjà au plafond, rejouez le parcours avec les données simulées des tests.

**À rendre** — Les modules et un tableau des comportements avant et après. Dans quel fichier changeriez-vous l’adresse de l’API ? Et le libellé du bouton ?

```bash
docker compose exec sandbox npm test -- tests/dashboard.test.jsx
```

## Indices

1. Quelles fonctions pourraient être testées sans navigateur ?
2. Quelle partie de l’application reste présente quand on passe de la liste à la fiche ?
