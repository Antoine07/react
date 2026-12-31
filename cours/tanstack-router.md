## Pourquoi mettre une recherche dans l’adresse ?
Vous avez filtré le catalogue pour voir les concerts de jazz à 30 € maximum. Vous envoyez le lien à un ami. Il l’ouvre et voit **tous les concerts**. Qu’est-ce qui a manqué dans le lien ?

<figure class="route-map">
<figcaption>Une adresse que l’on peut partager</figcaption>
<div class="route-url"><b>/concerts</b><span>?style=jazz</span><span>&amp;maxPrice=30</span></div>
<div class="route-parts"><span>Page<strong>Concerts</strong></span><span>Style<strong>Jazz</strong></span><span>Prix maximal<strong>30 €</strong></span></div>
</figure>

Une recherche conservée uniquement dans `useState` disparaît au rechargement. Ici, la page relit les filtres dans l’URL.

**TanStack Router** associe une adresse à un composant. Il permet aussi de vérifier les paramètres de l’adresse et de les modifier depuis React.

## Comment afficher la bonne page ?
Le catalogue, la fiche du concert 42 et celle du concert 73 ont trois adresses. Combien de composants de page faut-il écrire ? Deux suffisent, car les deux fiches ont la même présentation.

| Adresse | Page affichée |
|---|---|
| `/concerts` | Tous les concerts |
| `/concerts/42` | Fiche du concert 42 |
| `/concerts/73` | Fiche du concert 73 |

```jsx
import { createRootRoute, createRoute, createRouter, RouterProvider } from '@tanstack/react-router'

const rootRoute = createRootRoute()
const listRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/concerts',
  component: ConcertList
})
const concertRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/concerts/$concertId',
  component: ConcertPage
})
```

Une **route** associe un chemin à une page. Dans la route de la fiche, `$concertId` représente la partie qui varie. Elle joue le même rôle que `:concertId` avec React Router.

On rassemble les routes dans un arbre. `RouterProvider` affiche la page qui correspond à l’adresse actuelle.

```jsx
const routeTree = rootRoute.addChildren([listRoute, concertRoute])
const router = createRouter({ routeTree })

function App() {
  return <RouterProvider router={router} />
}
```

[Définir les routes en JavaScript](https://tanstack.com/router/latest/docs/framework/react/routing/code-based-routing)

## Link et useParams · Ouvrir une fiche
Vous cliquez sur « Jazz au parc ». Le catalogue connaît l’identifiant du concert, `'42'`. Comment le transmettre à la fiche pour qu’elle fonctionne aussi si on l’ouvre directement ?

```jsx
import { Link } from '@tanstack/react-router'

function ConcertList() {
  return <Link to="/concerts/$concertId" params={{ concertId: '42' }}>
    Jazz au parc
  </Link>
}
```

Le navigateur affiche `/concerts/42`. La fiche récupère le numéro avec `useParams`.

```jsx
function ConcertPage() {
  const { concertId } = concertRoute.useParams()
  return <h1>Concert n° {concertId}</h1>
}
```

**Résultat** — La page affiche « Concert n° 42 ». Pour le concert suivant, le même composant reçoit un autre identifiant.

**Erreur fréquente** — `concertId` vaut ici `'42'`. Si le catalogue contient des identifiants numériques, `42 === '42'` vaut faux.

[Paramètres du chemin](https://tanstack.com/router/latest/docs/framework/react/guide/path-params)

## useSearch · Retrouver les filtres
Le prix maximal passe de 30 € à 20 €. Vous restez dans le catalogue. Le chemin `/concerts` reste donc le même. Seule la partie après le `?` change. Elle contient les **paramètres de recherche**.

Un lien peut modifier ces paramètres en restant sur la même page.

```jsx
<Link to="/concerts" search={{ style: 'jazz', maxPrice: 30 }}>
  Jazz à 30 € maximum
</Link>
```

Dans `ConcertList`, le Hook `useSearch` lit les paramètres de la route.

```jsx
const { style, maxPrice } = listRoute.useSearch()
```

| Besoin | Où lire la valeur ? |
|---|---|
| Quel concert est ouvert ? | `concertRoute.useParams()` |
| Quel prix maximal a été choisi ? | `listRoute.useSearch()` |

Quand le prix affiché vient de l’adresse, le bouton « Précédent » retrouve aussi le filtre précédent si chaque choix a créé une entrée dans l’historique.

## validateSearch · Que faire d’un prix invalide ?
Un lien peut être modifié à la main. Que doit afficher la page si quelqu’un ouvre `/concerts?maxPrice=bonjour` ? Décidons d’appliquer un plafond de 100 € en l’absence de prix valide, tout en acceptant 0 pour les concerts gratuits.

Zod décrit les valeurs acceptées. Dans la déclaration de `listRoute`, on ajoute `validateSearch`.

```jsx
import { z } from 'zod'

const filters = z.object({
  style: z.string().catch(''),
  maxPrice: z.number().nonnegative().catch(100)
})

const listRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/concerts',
  validateSearch: filters,
  component: ConcertList
})
```

TanStack Router lit les paramètres et les transmet au schéma. `catch(100)` fournit une valeur de repli quand le prix est absent ou invalide.

| Paramètre de l’adresse | Valeur lue par le composant |
|---|---|
| `maxPrice=30` | 30 |
| `maxPrice=0` | 0, pour les concerts gratuits |
| `maxPrice=bonjour` | 100 |

La validation fournit une valeur utilisable au composant. L’adresse affichée peut encore contenir la saisie initiale.

[Valider les paramètres de recherche](https://tanstack.com/router/latest/docs/framework/react/guide/search-params)

## @exercice 37

## Router et Query · Qui fait quoi ?
Vous passez du jazz au rock puis revenez au jazz. Le routeur retrouve votre choix dans l’adresse. Pour retrouver aussi la liste correspondante, TanStack Query doit pouvoir distinguer les réponses du serveur.

<figure class="route-map">
<figcaption>Du filtre aux résultats</figcaption>
<div class="route-flow"><span>Router<strong>style = jazz</strong></span><i aria-hidden="true">→</i><span>Query<strong>Concerts de jazz</strong></span><i aria-hidden="true">→</i><span>React<strong>Liste à l’écran</strong></span></div>
</figure>

```jsx
import { useQuery } from '@tanstack/react-query'

function useConcerts() {
  const { style } = listRoute.useSearch()
  return useQuery({
    queryKey: ['concerts', style],
    queryFn: ({ signal }) => fetchConcerts(style, signal)
  })
}
```

Le composant appelle `useConcerts()` pour obtenir les données, l’état de chargement et les erreurs. `fetchConcerts` est la fonction du projet qui interroge le serveur. TanStack Query garde une copie de la réponse pour chaque style. Cette copie s’appelle le **cache**.

**Erreur fréquente** — Avec la seule clé `['concerts']`, le jazz et le rock partagent la même entrée. Chaque filtre utilisé par la requête doit faire partie de sa clé.

[Choisir une clé de requête](https://tanstack.com/query/latest/docs/framework/react/guides/query-keys)

## @exercice 38
