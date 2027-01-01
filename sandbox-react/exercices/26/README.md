# Exercice 26 · Filtrer deux étagères indépendamment

Fichiers de travail · `exercices/26/useSearch.js` · `exercices/26/App.jsx`

Affichez deux étagères, « À lire » et « À offrir ». Chacune contient Dune et Fondation et dispose de son propre champ de recherche.

Créez un Hook `useSearch(books)` qui conserve la saisie et renvoie les livres dont le titre commence par le texte saisi. La fonction `filterBooks(books, query)` fournie dans `model.js` distingue les majuscules et les minuscules. Un champ vide affiche tous les livres de son étagère.

**Essai** — Tapez « Du » dans « À lire » et « Fo » dans « À offrir ». Effacez la première recherche. Les deux livres réapparaissent dans « À lire ». Seul Fondation reste visible dans « À offrir ».
