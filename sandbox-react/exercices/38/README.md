# Exercice 38 · Charger un catalogue par genre

Fichier de travail · `exercices/38/App.jsx`

Affichez les livres avec TanStack Query. Le lecteur peut choisir « Tous », « Roman » ou « Technique ». Conservez le genre dans l’adresse et vérifiez-le avec Zod.

L’API `GET /api/books` renvoie tous les livres. Ajoutez `?genre=roman` ou `?genre=technique` pour limiter la réponse. Prévoyez un message pendant le chargement et en cas d’erreur.

**Essai** — Passez de « Roman » à « Technique ». La liste doit passer de deux à trois titres. Avec `?genre=inconnu` dans l’adresse de la page, les cinq livres doivent apparaître.
