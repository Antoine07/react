## Un dépôt GitHub, deux projets Vercel
Quand vous ouvrez `/dashboard`, le navigateur charge la page React. Pour connaître le nom de la personne connectée, React demande ensuite `/api/me` à Express. Ces deux requêtes ont la même origine dans le navigateur, mais elles ne sont pas traitées par le même programme.

<figure class="route-map">
<figcaption>Du dépôt GitHub aux deux projets Vercel</figcaption>
<div class="route-url"><b>mon-react/</b></div>
<div class="route-parts" style="grid-template-columns:repeat(auto-fit,minmax(min(100%,14rem),1fr))"><span>frontend/<strong>Vite → fichiers statiques</strong></span><span>backend/<strong>Express → Vercel Function</strong></span></div>
</figure>

| Atelier | Ce que vous allez vérifier |
|---|---|
| [1 · Publier React](deploiement.html#2) | La page est accessible depuis un autre appareil. |
| [2 · Mettre le site à jour](deploiement.html#5) | Un `git push` publie la nouvelle version. |
| [3 · Ajouter TanStack Router](deploiement.html#6) | La page `/dashboard` fonctionne après actualisation. |
| [4 · Déployer Express](deploiement.html#8) | L’adresse `/api/hello` renvoie du JSON. |
| [5 · Vérifier la connexion](deploiement.html#11) | Express reconnaît le cookie JWT après un redéploiement. |

Prévoyez Node.js 24, npm, Git et un compte GitHub personnel. Pour ce TP personnel et non commercial, vous pouvez utiliser [l’offre Hobby de Vercel](https://vercel.com/docs/plans/hobby).

**Vous avez déjà publié la première version du TP ?** Conservez le dépôt et le projet Vercel existants. Suivez [la mise à jour de l’arborescence](deploiement.html#8) avant d’ajouter Express.

## 1 · Préparer la page d’accueil
Dans un dossier de travail situé en dehors de tout dépôt Git, créez un projet Vite.

```bash
mkdir mon-react
cd mon-react
npm create vite@latest frontend -- --template react --no-interactive
cd frontend
npm install
npm run dev
```

Remplacez le contenu de `src/App.jsx` par ce composant.

```jsx
export default function App() {
  return <h1>Mes exercices React</h1>
}
```

Ouvrez l’adresse indiquée dans le terminal. Quand le titre apparaît, arrêtez le serveur avec `Ctrl+C`.

### Vérifier la version à publier

```bash
npm run build
npm run preview
```

La première commande crée `dist/`. Ce dossier contient `index.html` et les fichiers que le navigateur chargera en production. La seconde commande sert ces fichiers sur votre ordinateur.

**Essai** — Ouvrez la nouvelle adresse indiquée par Vite. Vous devez retrouver « Mes exercices React ». Arrêtez la prévisualisation avec `Ctrl+C`. Si le build échoue, corrigez la première erreur du terminal avant de continuer.

[Créer un projet Vite](https://vite.dev/guide/) · [Tester le build en local](https://vite.dev/guide/static-deploy.html)

## Envoyer les sources sur GitHub
Sur [GitHub](https://github.com/new), créez un dépôt personnel nommé `mon-react`, public ou privé. Laissez les options README, licence et `.gitignore` désactivées pour que le dépôt distant soit vide. Cliquez sur **Create repository**.

Vous êtes dans `mon-react/frontend/`. Remontez d’un niveau pour créer un seul dépôt Git qui contiendra les deux applications.

```bash
cd ..
git init
git add .
git status
```

Vous devez retrouver `frontend/src/`, `frontend/index.html`, `frontend/package.json` et `frontend/package-lock.json` parmi les fichiers à enregistrer. Le fichier `.gitignore` du modèle Vite exclut `node_modules/` et `dist/`. Vérifiez aussi qu’aucun fichier contenant un secret ne sera envoyé.

Remplacez `VOTRE_COMPTE` par votre identifiant GitHub dans la commande ci-dessous.

```bash
git commit -m "Crée la page d’accueil"
git branch -M main
git remote add origin https://github.com/VOTRE_COMPTE/mon-react.git
git push -u origin main
```

**Essai** — Actualisez la page du dépôt GitHub. Ouvrez `frontend/src/App.jsx` sur la branche `main` et retrouvez le titre de la page. Vercel utilisera ces sources pour reconstruire `dist/`.

[Ajouter un projet local à GitHub](https://docs.github.com/en/migrations/importing-source-code/using-the-command-line-to-import-source-code/adding-locally-hosted-code-to-github)

## Publier le site sur Vercel
Ouvrez [Nouveau projet sur Vercel](https://vercel.com/new). Connectez-vous avec GitHub et choisissez votre espace personnel Hobby. Si Vercel vous demande quels dépôts il peut lire, sélectionnez uniquement `mon-react`.

Repérez `mon-react` dans la liste et cliquez sur **Import**. Vercel détecte généralement Vite. Vérifiez les réglages proposés avant de les modifier.

| Réglage | Pour ce projet |
|---|---|
| Project Name | `mon-react-web` ou un nom disponible |
| Framework Preset | Vite |
| Root Directory | `frontend`, là où se trouve `package.json` |
| Install Command | Automatique |
| Build Command | `npm run build` |
| Output Directory | `dist` |

Cliquez sur **Deploy**. Quand le déploiement est prêt, ouvrez le domaine de production indiqué par Vercel et conservez cette adresse HTTPS.

**Essai** — Ouvrez cette adresse sur un téléphone, même si Vite est arrêté. Le titre « Mes exercices React » doit rester visible. Votre ordinateur peut maintenant être éteint.

[Importer un dépôt Git](https://vercel.com/docs/git) · [Configurer le build](https://vercel.com/docs/builds/configure-a-build)

## 2 · Mettre le site à jour avec git push
Dans `frontend/src/App.jsx`, remplacez « Mes exercices React » par « Mon carnet React ». Enregistrez le fichier et actualisez le site en ligne. **Pourquoi l’ancien titre est-il encore visible ?**

Vercel suit la branche de production du dépôt GitHub, ici `main`. Votre modification existe pour le moment sur votre ordinateur. Depuis `mon-react/`, envoyez-la sur GitHub.

```bash
cd frontend
npm run build
git add src/App.jsx
git commit -m "Renomme le carnet React"
git push
```

Dans **Deployments**, repérez le déploiement associé à ce commit. Quand il est prêt, actualisez la même adresse de production. Elle doit afficher « Mon carnet React ».

<figure class="route-map">
<figcaption>Le domaine de production suit la branche main</figcaption>
<div class="route-flow"><span>Branche main<strong>git push</strong></span><i aria-hidden="true">→</i><span>Vercel<strong>Nouveau build</strong></span><i aria-hidden="true">→</i><span>Production<strong>Même domaine</strong></span></div>
</figure>

Un envoi sur une autre branche crée par défaut une **prévisualisation** avec sa propre adresse. Vous pouvez vérifier les changements avant de les intégrer à `main`.

**À vous** — Ajoutez une phrase sous le titre. Publiez-la sans retourner dans les réglages du projet. Retrouvez ensuite le commit correspondant dans **Deployments**.

[Déploiements de production et de prévisualisation](https://vercel.com/docs/deployments/environments)

## 3 · Ajouter une page avec TanStack Router
Depuis `frontend/`, ajoutez une page `/dashboard` et conservez `App` pour l’accueil. Le tableau de bord est public pour ce premier essai. Vous en protégerez les données dans [l’atelier 5](deploiement.html#11).

```bash
npm install @tanstack/react-router
```

Remplacez le contenu de `src/main.jsx` par ce code.

```jsx
import { createRoot } from 'react-dom/client'
import {
  createRootRoute, createRoute, createRouter,
  Link, Outlet, RouterProvider
} from '@tanstack/react-router'
import App from './App.jsx'

function Layout() {
  return (
    <>
      <nav>
        <Link to="/">Accueil</Link>{' '}
        <Link to="/dashboard">Tableau de bord</Link>
      </nav>
      <Outlet />
    </>
  )
}

const rootRoute = createRootRoute({ component: Layout })
const homeRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/',
  component: App
})
const dashboardRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/dashboard',
  component: () => <h1>Tableau de bord</h1>
})

const routeTree = rootRoute.addChildren([homeRoute, dashboardRoute])
const router = createRouter({ routeTree })

createRoot(document.getElementById('root')).render(
  <RouterProvider router={router} />
)
```

Publiez la nouvelle version.

```bash
npm run build
git add src/main.jsx package.json package-lock.json
git commit -m "Ajoute la route du tableau de bord"
git push
```

**Essai** — Sur le site déployé, cliquez sur « Tableau de bord ». Copiez l’adresse et ouvrez-la dans un nouvel onglet. Pourquoi ce second accès peut-il renvoyer une erreur 404 ?

[Déclarer des routes en JavaScript](https://tanstack.com/router/latest/docs/framework/react/routing/code-based-routing)

## Pourquoi la route fonctionne-t-elle au clic mais pas au rechargement ?
| Action | Qui reçoit la demande en premier ? |
|---|---|
| Cliquer sur le lien « Tableau de bord » | TanStack Router est déjà chargé dans le navigateur. Il affiche la page. |
| Ouvrir directement `/dashboard` ou actualiser la page | Le navigateur demande `/dashboard` à Vercel. React n’a pas encore démarré. |

Vite a créé `dist/index.html`. Il n’a créé aucun fichier `dist/dashboard/index.html`. Pour cette application à page unique, demandez à Vercel de servir `index.html` pour les routes de l’application.

Créez `frontend/vercel.json` à côté de `frontend/package.json`. Pour le moment, le site ne contient que les routes React.

```json
{
  "rewrites": [
    { "source": "/(.*)", "destination": "/index.html" }
  ]
}
```

Cette **réécriture** conserve `/dashboard` dans la barre d’adresse. Une fois le JavaScript chargé, TanStack Router lit cette adresse et affiche le tableau de bord.

```bash
git add vercel.json
git commit -m "Permet l’accès direct aux routes React"
git push
```

**Essai** — Attendez la fin du déploiement, puis ouvrez directement `/dashboard`. Actualisez la page. Le tableau de bord doit rester visible et l’adresse doit toujours se terminer par `/dashboard`.

[Vite sur Vercel · Accès direct aux routes](https://vercel.com/docs/frameworks/frontend/vite)

## 4 · Créer une API Express
Dans notre projet, Vite produit le même fichier HTML pour tous les visiteurs. La réponse de `/api/me` dépend du cookie envoyé par chacun. C’est le rôle du serveur Express de le vérifier et de produire une réponse à la demande.

**Si vous reprenez le TP d’origine** avec Vite à la racine du dépôt, créez `frontend/` et déplacez-y les fichiers du projet Vite, y compris `vercel.json`, les fichiers de configuration et les deux fichiers npm. Gardez `.git` et `.gitignore` à la racine. Laissez de côté `node_modules/` et `dist/`. Dans `frontend/`, lancez `npm ci` puis `npm run build`. Envoyez la réorganisation sur GitHub et réglez **Root Directory** sur `frontend` dans le projet Vercel existant. Redéployez-le et vérifiez l’accueil.

### Ajouter le second dossier

Revenez dans `mon-react/` avec `cd ..` si vous êtes dans `frontend/`. Créez le dossier de l’API.

```bash
mkdir backend
cd backend
npm init -y
npm pkg set type=module
npm install express
```

La commande `npm pkg set type=module` permet d’utiliser `import` et `export`. Créez `backend/index.js`.

```js
import express from 'express'

const app = express()

app.get('/api/hello', (req, res) => {
  res.json({ message: 'Bonjour !' })
})

export default app
```

**Pourquoi exporter `app` ?** Vercel reconnaît ce fichier comme point d’entrée et exécute l’application Express dans une seule **Vercel Function**. Lorsqu’une requête arrive, Vercel peut réutiliser une instance ou en démarrer une autre. Vous n’avez aucun processus permanent à maintenir. C’est le principe du *serverless*.

[Déployer Express sur Vercel](https://vercel.com/docs/frameworks/backend/express)

## Publier le backend sur Vercel
Avant de publier Express, créez ou complétez `mon-react/.gitignore` à la racine du dépôt. Ces règles couvrent les deux dossiers.

```text
node_modules/
dist/
.env
.env.*
.vercel/
```

Depuis `backend/`, revenez à la racine du dépôt et publiez l’API.

```bash
cd ..
git add .gitignore backend/index.js backend/package.json backend/package-lock.json
git status
git commit -m "Ajoute une API Express"
git push
```

Dans [Vercel](https://vercel.com/new), importez **une deuxième fois le même dépôt GitHub**. Créez un nouveau projet pour l’API. Conservez les réglages du projet React.

| Réglage | Interface déjà publiée | Nouveau projet API |
|---|---|---|
| Project Name | `mon-react-web` | `mon-react-api` |
| Root Directory | `frontend` | `backend` |
| Framework Preset | Vite | Express |
| Build Command | `npm run build` | Automatique |
| Output Directory | `dist` | Automatique |

Cliquez sur **Deploy**. Copiez le domaine de production du backend. Dans la suite, `mon-react-api.vercel.app` est un exemple à remplacer par votre domaine.

**Essai** — Ouvrez `https://mon-react-api.vercel.app/api/hello`. Vous devez lire `{"message":"Bonjour !"}`. Un test sur `/` peut répondre 404 puisque vous n’avez déclaré que `/api/hello`.

[Importer plusieurs dossiers d’un dépôt dans Vercel](https://vercel.com/docs/monorepos)

## Comment React appelle-t-il Express ?
Sur le site React, `fetch('/api/hello')` demande au navigateur de contacter **le domaine du frontend**. Il faut donc indiquer à Vercel où transmettre les requêtes commençant par `/api/`.

<figure class="route-map">
<figcaption>Le navigateur conserve l’adresse du frontend</figcaption>
<div class="route-flow"><span>React<strong>GET /api/me</strong></span><i aria-hidden="true">→</i><span>Projet web<strong>Réécriture /api</strong></span><i aria-hidden="true">→</i><span>Projet API<strong>Express vérifie le JWT</strong></span></div>
</figure>

Remplacez tout le contenu de `frontend/vercel.json`. Utilisez le domaine de **production du backend**, sans ajouter de deuxième `https://`.

```json
{
  "rewrites": [
    {
      "source": "/api/:path*",
      "destination": "https://mon-react-api.vercel.app/api/:path*"
    },
    { "source": "/login", "destination": "/index.html" },
    { "source": "/dashboard", "destination": "/index.html" }
  ]
}
```

La première règle conserve le préfixe `/api` attendu par Express. Les deux autres servent la page React. Si vous renvoyez toutes les requêtes vers `index.html`, le navigateur risque de recevoir du HTML là où il attend du JSON.

Depuis la racine du dépôt, publiez cette configuration.

```bash
git add frontend/vercel.json
git commit -m "Transmet les requêtes API à Express"
git push
```

**Essai** — Ouvrez maintenant `/api/hello` sur le domaine du **frontend**. Vous devez retrouver le même JSON. Actualisez ensuite `/dashboard`. Le tableau de bord doit toujours s’ouvrir.

[Réécritures externes de Vercel](https://vercel.com/docs/routing/rewrites) · [Cookies et requêtes de même origine](https://developer.mozilla.org/fr/docs/Web/API/Fetch_API/Using_Fetch)

## 5 · Garder la même clé de signature JWT
Une première instance d’Express signe le JWT à la connexion. Une deuxième reçoit ensuite `GET /api/me`. Si chaque instance crée sa propre clé avec `randomBytes(32)` au démarrage, la deuxième peut refuser un JWT encore valide.

**Générez la clé une seule fois** dans votre terminal. Cette commande produit 32 octets aléatoires représentés par 64 caractères hexadécimaux.

```bash
node -e "console.log(require('node:crypto').randomBytes(32).toString('hex'))"
```

Dans le projet Vercel **du backend**, ouvrez **Settings → Environment Variables**. Ajoutez les trois variables pour l’environnement **Production**.

| Variable | Valeur |
|---|---|
| `JWT_SECRET` | Les 64 caractères générés, sans guillemets. |
| `FRONTEND_ORIGIN` | L’origine HTTPS du frontend, par exemple `https://mon-react-web.vercel.app`, sans chemin ni barre finale. |
| `DEMO_PASSWORD` | Un mot de passe aléatoire réservé au compte fictif, différent de la clé JWT. |

Le serveur lit la même valeur à chaque démarrage. L’exemple fourni vérifie aussi son format avant de l’utiliser.

```js
const secret = new TextEncoder().encode(process.env.JWT_SECRET)
```

Ne placez jamais ces secrets dans Git, dans `vercel.json` ni dans une variable `VITE_`. Vite inclut les valeurs exposées au frontend dans le JavaScript téléchargé par le navigateur.

Les changements de variables s’appliquent aux **nouveaux déploiements**. Le prochain envoi du code de l’API les prendra en compte. Pour une modification ultérieure sans changement de code, choisissez **Redeploy** sur le backend.

[Variables d’environnement sur Vercel](https://vercel.com/docs/environment-variables/managing-environment-variables) · [Variables exposées par Vite](https://vite.dev/guide/env-and-mode)

## Ajouter la connexion au tableau de bord
Téléchargez les [fichiers de connexion React et Express](exemples/vercel-jwt.zip). L’archive reprend le principe du [tableau de bord avec JWT](jwt-tanstack-router.html). Elle complète le projet des quatre premiers ateliers.

Décompressez l’archive en dehors du dépôt. Copiez les fichiers suivants dans les dossiers indiqués, sans remplacer les dossiers entiers. Conservez `frontend/src/App.jsx` et votre `frontend/vercel.json`.

| Fichier à copier | Rôle |
|---|---|
| `backend/index.js` | Conserve `/api/hello` et ajoute la connexion, la vérification du JWT et la déconnexion. |
| `backend/dev.js` | Démarre Express sur le port 3101 pour les essais locaux. |
| `frontend/src/main.jsx` | Ajoute `/login` et vérifie `/api/me` avant d’afficher `/dashboard`. |
| `frontend/vite.config.js` | Transmet `/api` à Express en développement. |

Depuis la racine du dépôt, installez les deux dépendances du backend.

```bash
cd backend
npm install cookie-parser jose
cd ..
```

### Que devient le cookie ?

Lors de la connexion, Express signe un JWT valable 15 minutes. La réponse passe par le frontend et dépose un cookie `HttpOnly`, limité au chemin `/api`. En production, `Secure` impose HTTPS. Aucun attribut `Domain` ne force le cookie sur le domaine du backend.

```js
const response = await fetch('/api/me')
```

Le navigateur joint le cookie à cette requête de même origine. React reçoit uniquement l’identité. Le contrôle `beforeLoad` décide quelle page afficher. Express vérifie aussi le JWT sur `/api/private` pour protéger les données.

[Comprendre Set-Cookie](https://developer.mozilla.org/fr/docs/Web/HTTP/Reference/Headers/Set-Cookie)

## Tester en local puis publier la connexion
Créez `backend/.env.local`. Remplacez les deux valeurs entre chevrons. Générez une **autre clé** pour les essais locaux et utilisez un mot de passe de démonstration distinct.

```text
JWT_SECRET=<64 caractères hexadécimaux>
FRONTEND_ORIGIN=http://localhost:5189
DEMO_PASSWORD=<mot de passe local>
```

Libérez les ports 3101 et 5189 si un autre exemple les utilise. Ouvrez deux terminaux à la racine du dépôt. Dans le premier, lancez Express.

```bash
cd backend
node --env-file=.env.local dev.js
```

Dans le second, lancez Vite.

```bash
cd frontend
npm run dev
```

Ouvrez `http://localhost:5189/dashboard`. La page de connexion apparaît. Utilisez `demo@example.com` et le mot de passe local. Vérifiez que le bouton « Lire les données privées » affiche votre adresse.

### Publier les deux parties

Arrêtez les deux serveurs avec `Ctrl+C`. Dans le terminal du frontend, vérifiez le build et revenez à la racine.

```bash
npm run build
cd ..
git check-ignore backend/.env.local
git add backend/index.js backend/dev.js backend/package.json backend/package-lock.json
git add frontend/src/main.jsx frontend/vite.config.js
git status
```

`git check-ignore` doit afficher `backend/.env.local`. Ce fichier doit être absent des fichiers prêts à être envoyés. Vérifiez ensuite les modifications et publiez-les.

```bash
git commit -m "Protège le tableau de bord avec Express et un cookie JWT"
git push
```

Attendez que les deux projets soient prêts. Utilisez le domaine de production du frontend. Une adresse de prévisualisation a une origine différente et sera refusée par le contrôle des requêtes POST.

## Vérifier le déploiement complet
Ouvrez une fenêtre de navigation privée sur le domaine du **frontend**. Dans l’onglet Réseau, observez les réponses de l’API.

| Action | Résultat attendu |
|---|---|
| Ouvrir `/api/hello` | `200` et un message JSON. |
| Ouvrir `/dashboard` sans session | `/api/me` répond `401`. Le routeur affiche `/login`. |
| Se connecter avec `demo@example.com` et le mot de passe de production | `POST /api/login` répond `200`. Le tableau de bord affiche l’adresse. |
| Actualiser puis lire les données privées | `/api/me` et `/api/private` répondent `200`. |
| Se déconnecter puis rouvrir `/dashboard` | Le cookie a disparu. Le formulaire revient. |

**À vous** — Reconnectez-vous. Redéployez uniquement le backend sans changer `JWT_SECRET`. Avant l’expiration des 15 minutes, actualisez le tableau de bord. Expliquez pourquoi la même session est encore reconnue.

### Si le résultat diffère

| Symptôme | Vérification |
|---|---|
| Vercel ne trouve pas `package.json`. | Vérifiez **Root Directory** pour chaque projet. |
| `/dashboard` renvoie une 404 après actualisation. | Vérifiez les règles de `frontend/vercel.json`. |
| `/api/hello` renvoie du HTML. | Vérifiez la destination de la règle `/api/:path*` et testez directement le domaine de production du backend. |
| Le formulaire reçoit `403`. | Comparez l’en-tête `Origin` à `FRONTEND_ORIGIN`, port compris. |
| L’API répond `503` sur `/api/me`. | Vérifiez les trois variables du backend, puis redéployez-le. |

**À remettre** — Fournissez le lien du dépôt et les deux adresses de production. Expliquez le trajet d’une requête `/api/me`. Ne transmettez ni la clé, ni le mot de passe, ni le cookie.

Ce compte unique sert à étudier le déploiement. Pour gérer de vrais utilisateurs, il faudra un stockage persistant externe et une gestion des comptes adaptée.
