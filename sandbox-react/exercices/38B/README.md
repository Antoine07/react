# Atelier 38B · Le paradoxe de Monty Hall

Fichiers de travail · `exercices/38B/App.jsx` · `exercices/38B/simulation.js` · `exercices/38B/analyse.md` · `exercices/38B/server.js`

Faut-il changer de porte pour gagner la voiture ? Créez un jeu et une simulation pour comparer les deux stratégies.

Sur `/`, expliquez les règles. Placez la navigation commune et `Outlet` dans la route racine.

**Jouer** — Sur `/monty/jouer`, cachez au hasard une voiture et deux chèvres derrière trois portes. Après le premier choix, le présentateur ouvre une autre porte qui cache une chèvre. Bloquez les portes et proposez « Conserver » ou « Changer ». Révélez alors la voiture, annoncez le résultat et proposez « Rejouer ». Gardez la partie dans `useState`. La voiture reste en place jusqu’à la fin de la manche.

**Comparer** — Dans `simulation.js`, écrivez `simulateMontyHall(rounds)` en JavaScript, sans React. Pour chaque manche, tirez au hasard la position de la voiture et le premier choix. Comparez les deux stratégies sur ces mêmes tirages.

**Afficher** — Sur `/monty/statistiques/$nombreParties`, validez le nombre de parties dans le `loader` et lancez la simulation. Affichez les victoires et les pourcentages avec `useLoaderData()`, sans `useEffect` ni `useState`. Proposez des liens pour 10, 100, 1 000 et 10 000 parties.

**Essais** — Ouvrez directement `/monty/statistiques/10000`. Le total des victoires doit valoir 10 000. Acceptez les entiers de 1 à 100 000 inclus. Pour `abc`, `-10`, `0`, `2.5` ou `100001`, affichez une erreur avec `errorComponent`.

**À remettre** — Un dépôt GitHub avec l’application et un README qui présente vos résultats et répond aux questions du TP. L’application doit démarrer avec `npm install` puis `npm run dev`.

**Bonus** — Faites calculer les statistiques par Express avec `GET /api/monty/10000`. Gérez l’attente, les erreurs HTTP et le préchargement au survol.
