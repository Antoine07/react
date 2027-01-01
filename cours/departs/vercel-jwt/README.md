# Atelier 5 · Connexion du tableau de bord

Ce complément s’utilise après la création des deux projets Vercel. Il s’appuie sur le projet Vite et l’API Express des ateliers 1 à 4.

Copiez les quatre fichiers aux emplacements indiqués. Gardez votre page d’accueil, vos fichiers npm et votre configuration `frontend/vercel.json`.

- `backend/index.js` exporte l’application Express pour Vercel.
- `backend/dev.js` démarre un serveur HTTP local.
- `frontend/src/main.jsx` utilise TanStack Router et importe votre composant `App.jsx`.
- `frontend/vite.config.js` relaie les appels `/api` en développement.

Le frontend utilise React, React DOM, Vite et `@tanstack/react-router`. Le backend utilise Express en modules ES. Depuis `backend/`, lancez `npm install cookie-parser jose`.

## Essai local avec Node 24

Vérifiez que `.env.*` est exclu de Git. Générez une clé locale avec la commande suivante.

```bash
node -e "console.log(require('node:crypto').randomBytes(32).toString('hex'))"
```

Dans `backend/.env.local`, remplacez les deux valeurs entre chevrons.

```text
FRONTEND_ORIGIN=http://localhost:5189
JWT_SECRET=<clé locale de 64 caractères hexadécimaux>
DEMO_PASSWORD=<mot de passe de démonstration local>
```

Depuis `backend/`, exécutez `node --env-file=.env.local dev.js`. Dans un autre terminal, depuis `frontend/`, lancez `npm run dev`. Ouvrez `http://localhost:5189/dashboard` et connectez-vous avec `demo@example.com` et le mot de passe local.

## Sur Vercel

Configurez les trois variables dans le projet backend, pour Production. Utilisez des valeurs différentes pour la clé et le mot de passe. `FRONTEND_ORIGIN` est l’origine HTTPS de production du site React, sans barre finale. Redéployez après tout changement de variable.

Sur le domaine du frontend, vérifiez que `/api/hello` renvoie du JSON. Le compte est fictif. Le TP ne gère ni base de données ni renouvellement automatique du JWT.
