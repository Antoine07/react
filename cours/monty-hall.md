## Quelle porte choisissez-vous ?
Trois portes sont fermées. Derrière l’une se trouve une voiture, derrière chacune des deux autres une chèvre. Vous choisissez la porte 1.

Le présentateur connaît l’emplacement de la voiture. Il ouvre toujours une porte que vous n’avez pas choisie et qui cache une chèvre. S’il a deux possibilités, il en tire une au hasard.

<figure class="route-map">
<figcaption>Le présentateur vient d’ouvrir la porte 3</figcaption>
<div class="route-parts"><span>Porte 1<strong>Votre choix</strong></span><span>Porte 2<strong>Encore fermée</strong></span><span>Porte 3<strong>Une chèvre</strong></span></div>
</figure>

Gardez-vous la porte 1 ou passez-vous à la porte 2 ? Notez votre intuition avant de jouer. Vous la comparerez aux résultats de la simulation.

## Trois pages, une navigation commune
Pour créer votre propre dépôt, démarrez un projet React en JavaScript avec Vite.

```bash
npm create vite@latest monty-hall -- --template react
cd monty-hall
npm install
npm install @tanstack/react-router
npm run dev
```

La route racine contient la navigation commune. Son composant `Outlet` affiche la page qui correspond à l’adresse.

| Chemin | Ce que voit le joueur |
|---|---|
| `/` | Les règles et les liens vers les deux autres pages |
| `/monty/jouer` | Trois portes et les décisions à prendre |
| `/monty/statistiques/$nombreParties` | Les résultats pour le nombre de parties demandé |

Le premier choix appartient à la partie en cours. Le nombre de manches à simuler, lui, se lit dans l’adresse. Ouvrir `/monty/statistiques/10000` doit donc fonctionner même si personne n’a encore joué.

## @exercice 38B

## Deux stratégies pour une même partie
Imaginez que la voiture soit derrière la porte 2 et que le candidat choisisse la porte 1. Le présentateur ouvre la porte 3. Que gagne le candidat s’il conserve sa porte ? Et s’il change ?

Pour que la comparaison soit équitable, évaluez les deux décisions sur la même manche. Tirez une nouvelle position et un nouveau premier choix seulement à la manche suivante.

Dans `simulation.js`, la fonction `simulateMontyHall(1000)` pourrait renvoyer cet objet.

```js
{
  rounds: 1000,
  stayWins: 338,
  switchWins: 662,
  stayRate: 0.338,
  switchRate: 0.662
}
```

Ces chiffres illustrent le format attendu. Présentez les taux sous forme de pourcentages. Sur chaque manche, une seule stratégie gagne. Le total des victoires doit donc toujours correspondre au nombre de manches.

## De l’adresse au résultat
Lorsque vous ouvrez `/monty/statistiques/10000`, `params.nombreParties` vaut la chaîne `'10000'`. Le `loader` doit convertir et valider ce paramètre avant de lancer le calcul.

<figure class="route-map">
<figcaption>Une simulation de 10 000 manches</figcaption>
<div class="route-flow"><span>Adresse<strong>10 000 parties</strong></span><i aria-hidden="true">→</i><span>loader<strong>Simulation</strong></span><i aria-hidden="true">→</i><span>useLoaderData()<strong>Résultats</strong></span></div>
</figure>

Dans le composant de statistiques, lisez les données de la route.

```jsx
const results = statsRoute.useLoaderData()
```

**Essais** — Passez de 10 à 100 puis à 10 000 parties. Vérifiez le total après chaque navigation. Testez aussi les bornes 1 et 100 000. Avec `/monty/statistiques/2.5`, la page doit expliquer pourquoi le nombre de parties est invalide.

## Que montrent vos résultats ?
Dans le README de votre dépôt GitHub, présentez les résultats de plusieurs simulations. Précisez le nombre de parties, le nombre de victoires et le pourcentage obtenu pour chaque stratégie.

1. Quelle est la probabilité de choisir la voiture dès le premier essai ?
2. Si le premier choix est incorrect, quelle stratégie gagne ? Pourquoi ?
3. Quelle stratégie recommandez-vous ? Comparez ses chances théoriques à vos mesures.
4. Pourquoi deux simulations de même taille donnent-elles parfois des taux différents ?
5. Pourquoi conserver la partie dans `useState` et confier la simulation au `loader` ?
6. Si React affiche à nouveau le composant de statistiques sans relancer le `loader`, que deviennent les résultats ?

Vérifiez que le projet démarre après `npm install` puis `npm run dev`. Le choix du design est libre. Réalisez le TP en JavaScript, sans bibliothèque graphique supplémentaire.

## Bonus · Déplacer la simulation dans Express
La page React conserve la même adresse. Le calcul se fait maintenant sur le serveur. Dans un projet autonome, installez Express avec `npm install express` et dirigez les appels à `/api` vers ce serveur avec le proxy de Vite.

| Requête | Réponse attendue |
|---|---|
| `GET /api/monty/10000` | Statut 200 et le même objet de résultats que dans la version locale |
| `GET /api/monty/0` | Statut 400 et un message explicite |

Validez aussi le nombre de parties côté serveur. Dans le `loader` asynchrone, appelez l’API avec `fetch`. Vérifiez `response.ok` et levez une erreur si la requête échoue.

**Essai** — Ralentissez le réseau et ouvrez directement la page pour voir `pendingComponent`. Vérifiez qu’une erreur HTTP déclenche `errorComponent`.

**Préchargement** — Ajoutez `preload="intent"` aux liens. Survolez un lien encore jamais ouvert et observez l’onglet Réseau. À quel moment la simulation démarre-t-elle ?
