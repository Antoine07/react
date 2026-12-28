# Atelier 30 · Réorganiser le code sans perdre la recherche

Fichier de travail · `exercices/30/App.jsx`

Dans le tableau de bord, les requêtes, la recherche et l’affichage sont réunis dans un même fichier. L’équipe veut pouvoir changer l’adresse de l’API sans modifier les cartes.

**Objectif** — Réorganiser une application existante en préservant ses comportements.

**Départ** — La fiche fournit une liste réduite à la recherche et aux validations locales. Dans `App.jsx`, tout le code est mélangé. La liste est chargée depuis un fichier JSON. Les tests de `App.test.jsx` servent à repérer les régressions pendant le découpage.

1. Lancez les tests avec la commande fournie. Essayez le parcours ci-dessous et relevez les résultats.
2. Séparez la lecture du fichier, la recherche et la présentation. Regroupez la lecture, la nouvelle tentative et la validation locale dans un Hook `useStudents`. Créez un reducer pour organiser les changements d’état.
3. Relancez les tests après chaque extraction. Gardez le filtre actif pendant une validation.

**Vérification** — Tapez « lin ». Seule Lin doit rester visible. Validez une fois. Le score de Lin passe de 0 à 1 et la saisie reste « lin ». Videz le champ et vérifiez qu’Ada reste à 2. Un rechargement complet rétablit les valeurs du fichier.

**À rendre** — Les modules et un tableau des comportements avant et après. Dans quel fichier changeriez-vous l’adresse de l’API ? Et le libellé du bouton ?

```bash
docker compose exec sandbox npm test -- exercices/30
```
