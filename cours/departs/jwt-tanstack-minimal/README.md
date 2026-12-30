# JWT minimal + TanStack Router

Suite directe de l'exemple jwt-minimal. Aucun refresh token, base SQL, TypeScript ni déploiement Docker.

## Lancer

Node.js 24 LTS recommandé.

```bash
npm install
npm run dev
```

Ouvrir http://localhost:5174. API : port 3001.
Arrêter l'ancienne démo si elle utilise encore le port 3001.

Identifiants fictifs : demo@example.com / Demo123456!

## Une seule nouveauté côté API : GET /api/me

```js
app.get('/api/me', requireAuth, (req, res) => {
  res.set('Cache-Control', 'no-store')
  res.json({ email: req.user })
})
```

Le middleware existant vérifie le JWT. Il renvoie 401 si ce JWT est absent, invalide ou expiré.

## Les routes React

| URL | Accès |
|---|---|
| / | Public |
| /login | Public |
| /dashboard | Protégé par beforeLoad |

Dans src/main.jsx, beforeLoad demande GET /api/me avant de monter Dashboard.
Si le JWT est invalide, throw redirect renvoie le visiteur sur /login.
Si la vérification réussit, la route est chargée et peut utiliser l'e-mail retourné.

Important : ce garde améliore la navigation, mais seule l'API protège les données.
GET /api/private utilise toujours requireAuth.

## Tester

1. Ouvrir directement http://localhost:5174/dashboard sans connexion : redirection vers /login.
2. Saisir un mauvais mot de passe : message d'erreur.
3. Se connecter : redirection vers /dashboard.
4. Cliquer sur Lire les données privées : données de l'API.
5. Actualiser le dashboard : la session est vérifiée à nouveau.
6. Se déconnecter : retour à /login.
7. Tenter de revenir au dashboard : accès refusé.

Démonstration locale : identifiants fictifs, cookie HttpOnly et SameSite=Strict, pas de refresh. Le JWT expire après quinze minutes ; une nouvelle connexion est requise. La déconnexion retire le cookie, mais un JWT copié reste valable jusqu'à son expiration. Ne pas exposer directement cette version sur Internet.

Documentation : https://tanstack.com/router/latest/docs/framework/react/guide/authenticated-routes
