## Comment passer de localhost à une adresse publique ?
Vous envoyez l’adresse `http://localhost:5173` à une autre personne. En l’ouvrant, son navigateur cherche un serveur sur **son propre ordinateur**. Pour qu’elle puisse consulter votre application, vous allez la publier sur Vercel.

<figure class="route-map">
<figcaption>Du code React à la page affichée</figcaption>
<div class="route-flow"><span>Ordinateur<strong>Code React</strong></span><i aria-hidden="true">→</i><span>GitHub<strong>Dépôt Git</strong></span><i aria-hidden="true">→</i><span>Vercel<strong>Build Vite</strong></span><i aria-hidden="true">→</i><span>Navigateur<strong>Site en HTTPS</strong></span></div>
</figure>

GitHub conserve les versions de votre code. Vercel récupère une version, exécute la commande de compilation et publie les fichiers produits par Vite. C’est le **déploiement**.

Les trois ateliers se font dans le même projet React en JavaScript.

- [1 · Publier une page](deploiement.html#2) et l’ouvrir depuis un autre appareil.
- [2 · Publier une modification](deploiement.html#5) avec `git push`.
- [3 · Ouvrir directement une route](deploiement.html#6) avec TanStack Router.

Vous aurez besoin de Node.js, de npm, de Git et d’un compte GitHub personnel. Pour ce projet personnel et non commercial, vous pouvez utiliser [l’offre gratuite Hobby de Vercel](https://vercel.com/docs/plans/hobby).

**Périmètre du TP.** Vous déployez uniquement l’interface React. La page `/dashboard` sera publique et contiendra des données fictives. Le serveur Express et l’authentification par JWT feront l’objet d’un déploiement distinct.

## 1 · Préparer la page d’accueil
Dans un dossier de travail situé en dehors de tout dépôt Git, créez un projet Vite.

```bash
npm create vite@latest mon-react -- --template react --no-interactive
cd mon-react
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

Dans le dossier `mon-react`, préparez le premier commit.

```bash
git init
git add .
git status
```

Vous devez retrouver `src/`, `index.html`, `package.json` et `package-lock.json` parmi les fichiers à enregistrer. Le fichier `.gitignore` du modèle Vite exclut `node_modules/` et `dist/`. Vérifiez aussi qu’aucun fichier contenant un secret ne sera envoyé.

Remplacez `VOTRE_COMPTE` par votre identifiant GitHub dans la commande ci-dessous.

```bash
git commit -m "Crée la page d’accueil"
git branch -M main
git remote add origin https://github.com/VOTRE_COMPTE/mon-react.git
git push -u origin main
```

**Essai** — Actualisez la page du dépôt GitHub. Ouvrez `src/App.jsx` sur la branche `main` et retrouvez le titre de la page. Vercel utilisera ces sources pour reconstruire `dist/`.

[Ajouter un projet local à GitHub](https://docs.github.com/en/migrations/importing-source-code/using-the-command-line-to-import-source-code/adding-locally-hosted-code-to-github)

## Publier le site sur Vercel
Ouvrez [Nouveau projet sur Vercel](https://vercel.com/new). Connectez-vous avec GitHub et choisissez votre espace personnel Hobby. Si Vercel vous demande quels dépôts il peut lire, sélectionnez uniquement `mon-react`.

Repérez `mon-react` dans la liste et cliquez sur **Import**. Vercel détecte généralement Vite. Vérifiez les réglages proposés avant de les modifier.

| Réglage | Pour ce projet |
|---|---|
| Project Name | `mon-react` ou un nom disponible |
| Framework Preset | Vite |
| Root Directory | `./`, là où se trouve `package.json` |
| Install Command | Automatique |
| Build Command | `npm run build` |
| Output Directory | `dist` |

Cliquez sur **Deploy**. Quand le déploiement est prêt, ouvrez le domaine de production indiqué par Vercel et conservez cette adresse HTTPS.

**Essai** — Fermez le terminal et ouvrez cette adresse sur un téléphone. Le titre « Mes exercices React » doit rester visible. Votre ordinateur peut maintenant être éteint.

[Importer un dépôt Git](https://vercel.com/docs/git) · [Configurer le build](https://vercel.com/docs/builds/configure-a-build)

## 2 · Mettre le site à jour avec git push
Dans `src/App.jsx`, remplacez « Mes exercices React » par « Mon carnet React ». Enregistrez le fichier et actualisez le site en ligne. **Pourquoi l’ancien titre est-il encore visible ?**

Vercel suit la branche de production du dépôt GitHub, ici `main`. Votre modification existe pour le moment sur votre ordinateur.

```bash
npm run build
git add src/App.jsx
git commit -m "Renomme le carnet React"
git push
```

Dans **Deployments**, repérez le déploiement associé à ce commit. Quand il est prêt, actualisez la même adresse de production. Elle doit afficher « Mon carnet React ».

<figure class="route-map">
<figcaption>Quelle adresse faut-il partager ?</figcaption>
<div class="route-flow"><span>Branche main<strong>git push</strong></span><i aria-hidden="true">→</i><span>Vercel<strong>Nouveau build</strong></span><i aria-hidden="true">→</i><span>Production<strong>Même domaine</strong></span></div>
</figure>

Un envoi sur une autre branche crée par défaut une **prévisualisation** avec sa propre adresse. Vous pouvez vérifier les changements avant de les intégrer à `main`.

**À vous** — Ajoutez une phrase sous le titre. Publiez-la sans retourner dans les réglages du projet. Retrouvez ensuite le commit correspondant dans **Deployments**.

[Déploiements de production et de prévisualisation](https://vercel.com/docs/deployments/environments)

## 3 · Ajouter une page avec TanStack Router
Vous allez ajouter la page `/dashboard` et conserver `App` pour l’accueil.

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

Créez `vercel.json` à côté de `package.json`.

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

## Vérifier le déploiement
**À remettre** — Fournissez le lien du dépôt GitHub, l’adresse de production et l’adresse complète du tableau de bord. Pour un dépôt privé, assurez-vous que la personne qui corrige peut le consulter.

### Trois vérifications

- Ouvrez l’accueil depuis un autre appareil. Le titre et la phrase ajoutée sont visibles.
- Retrouvez dans Vercel le commit GitHub qui a publié la dernière version.
- Collez l’adresse du tableau de bord dans un nouvel onglet, puis actualisez la page. Vous arrivez toujours sur le tableau de bord.

### Si le résultat diffère

| Symptôme | Vérification |
|---|---|
| Vercel ne trouve pas `package.json`. | Vérifiez le dossier choisi dans **Root Directory**. |
| Le build échoue. | Ouvrez les logs du déploiement, repérez la première erreur et reproduisez-la avec `npm run build`. |
| Le site affiche encore l’ancien titre. | Comparez le dernier commit de `main` au déploiement de production et vérifiez le domaine ouvert. |
| Seul le rechargement renvoie une 404. | Vérifiez la présence de `vercel.json` sur GitHub à la racine du projet déployé. |

**Pour aller plus loin.** Si votre application appelle `localhost`, chaque visiteur contactera sa propre machine. Il faudra héberger l’API séparément et utiliser son adresse HTTPS. Les [variables Vite préfixées par `VITE_`](https://vite.dev/guide/env-and-mode) sont lisibles dans le navigateur. La clé de signature d’un JWT doit rester sur le serveur.
