# Ateliers React · CODA

Avec Node 24, exécutez `npm ci` puis `npm run dev` dans ce dossier. Ouvrez l’adresse locale indiquée. Utilisez les onglets pour comparer les étapes. Chaque fichier dans `src` peut être modifié indépendamment, sauf `schema.js` qui sert aux deux derniers formulaires. Travaillez sur une copie de ce fichier pour vos essais.

- Saisie et validation manuelle utilisent `Controlled.jsx` puis `Manual.jsx`.
- Zod utilise `Validation.jsx` et `schema.js`.
- React Hook Form utilise `Registration.jsx`.
- Les activités du jour 4 utilisent `Selection.jsx` et `Cache.jsx`.

Les inscriptions et les lectures réseau sont simulées localement. Utilisez des données fictives. Aucun service externe ni compte ne sont nécessaires après installation.

Lancez `npm test` sur la version d’origine puis `npm run build` pour compiler. Les tests de la version d’origine peuvent demander une adaptation quand vous modifiez les règles des exercices.

## Approfondissements facultatifs

- Zustand · Sélection ouvre `src/StudentChoice.jsx`. Pour l’exercice 35, sélectionnez « 35 · Favoris » et modifiez `src/Favorites.jsx`.
- TanStack Query · Réservation ouvre `src/Bookings.jsx`. Pour l’exercice 36, sélectionnez « 36 · Groupes » et modifiez `src/Groups.jsx`. Le serveur fictif est dans `src/groupApi.js`.

Les défauts des deux points de départ sont intentionnels. Rechargez la page pour réinitialiser les données en mémoire.
