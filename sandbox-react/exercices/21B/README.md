# Exercice 21B · Créer une ressource privée

Fichiers de travail · `exercices/21B/server.js` · `exercices/21B/main.jsx`

Ajoutez une route `GET /api/profile` qui renvoie le prénom et l’e-mail du compte connecté. Ajoutez un bouton « Mon profil » pour demander et afficher ces deux informations.

Le compte fictif de Camille utilise `demo@example.com` et `Demo123456!`.

**Essai** — Demandez le profil avant la connexion, après la connexion puis après la déconnexion. Les statuts attendus sont `401`, `200` et `401`. Le prénom et l’e-mail ne doivent apparaître dans la réponse que lors du deuxième essai.
