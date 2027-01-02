import { createRoot } from 'react-dom/client'
import {
  createRootRoute, createRoute, createRouter, RouterProvider,
  Link, Outlet
} from '@tanstack/react-router'
import { TanStackRouterDevtools } from '@tanstack/react-router-devtools'
import './style.css'

const articles = [
  { id: 'port', title: 'Le marché du port', body: 'Les pêcheurs ouvrent leurs étals le samedi à huit heures.' },
  { id: 'velo', title: 'Une balade à vélo', body: 'Depuis la gare, suivez le canal sur six kilomètres.' }
]

// Le menu reste en place. Outlet affiche la page choisie par le routeur.
function Layout() {
  return <>
    <header>
      <strong>Le carnet des sorties</strong>
      <nav>
        <Link to="/" activeOptions={{ exact: true }}>Accueil</Link>
        <Link to="/articles">Articles</Link>
        <Link to="/about">À propos</Link>
      </nav>
    </header>
    <main><Outlet /></main>
    <TanStackRouterDevtools initialIsOpen={false} />
  </>
}

function Home() {
  return <>
    <h1>Où sortir ce week-end ?</h1>
    <p><Link to="/articles">Parcourir les articles</Link></p>
  </>
}

function Articles() {
  return <>
    <h1>Les articles</h1>
    {articles.map(article =>
      <article key={article.id}>
        <Link to="/articles/$articleId" params={{ articleId: article.id }}>
          {article.title}
        </Link>
        <span>Identifiant · {article.id}</span>
      </article>
    )}
  </>
}

// La même page traite les deux identifiants, y compris après un rechargement.
function Article() {
  const { articleId } = articleRoute.useParams()
  const article = articles.find(item => item.id === articleId)
  return <>
    <Link to="/articles">← Tous les articles</Link>
    <h1>{article?.title ?? 'Article introuvable'}</h1>
    {article && <p>{article.body}</p>}
  </>
}

function About() {
  return <><h1>À propos</h1><p>Deux idées de sortie à partager près de chez vous.</p></>
}

const rootRoute = createRootRoute({ component: Layout })
const homeRoute = createRoute({
  getParentRoute: () => rootRoute, path: '/', component: Home
})
const articlesRoute = createRoute({
  getParentRoute: () => rootRoute, path: '/articles', component: Articles
})
const articleRoute = createRoute({
  getParentRoute: () => rootRoute, path: '/articles/$articleId', component: Article
})
const aboutRoute = createRoute({
  getParentRoute: () => rootRoute, path: '/about', component: About
})

// Les quatre pages utilisent le même menu.
const routeTree = rootRoute.addChildren([homeRoute, articlesRoute, articleRoute, aboutRoute])
const router = createRouter({ routeTree })
createRoot(document.getElementById('root')).render(<RouterProvider router={router} />)
