import React, { useState } from 'react'
import { createRoot } from 'react-dom/client'
import { requestWithRefresh } from './client.js'
import {
  createRootRoute,
  createRoute,
  createRouter,
  RouterProvider,
  Link,
  Outlet,
  redirect,
  useNavigate
} from '@tanstack/react-router'

// 1. Le layout commun à toutes les pages.
// Outlet est remplacé par le composant de la route courante.
function Layout() {
  return (
    <main>
      <nav>
        <Link to="/">Accueil</Link>{' | '}
        <Link to="/login">Connexion</Link>{' | '}
        <Link to="/dashboard">Dashboard</Link>
      </nav>
      <hr />
      <Outlet />
    </main>
  )
}

// 2. Page publique : aucun JWT nécessaire.
function Home() {
  const [message, setMessage] = useState('')

  async function loadPublic() {
    try {
      const response = await fetch('/api/public')
      const data = await response.json()
      setMessage(data.message)
    } catch { setMessage('API indisponible') }
  }

  return <>
    <h1>Accueil public</h1>
    <button onClick={loadPublic}>Lire les données publiques</button>
    <p role="status">{message}</p>
  </>
}

// 3. Page de connexion : le serveur vérifie les identifiants
// et renvoie le JWT dans un cookie HttpOnly.
function Login() {
  const navigate = useNavigate()
  const [email, setEmail] = useState('demo@example.com')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  async function login(event) {
    event.preventDefault()
    setError('')
    setBusy(true)

    try {
      const response = await fetch('/api/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      })

      if (!response.ok) {
        const data = await response.json()
        setError(data.message)
        return
      }

      // Le cookie JWT a été enregistré par le navigateur.
      // TanStack Router vérifiera /api/me avant d'afficher Dashboard.
      await navigate({ to: '/dashboard', replace: true })
    } catch {
      setError('API indisponible')
    } finally { setBusy(false) }
  }

  return <>
    <h1>Connexion</h1>
    <form onSubmit={login}>
      <label>E-mail <input type="email" required value={email}
        onChange={event => setEmail(event.target.value)} /></label>
      <label>Mot de passe <input type="password" required value={password}
        onChange={event => setPassword(event.target.value)} /></label>
      <button type="submit" disabled={busy}>Se connecter</button>
    </form>
    {error && <p role="alert">{error}</p>}
  </>
}

// 4. Page privée : beforeLoad a déjà validé la connexion.
function Dashboard() {
  // Récupère l'identité retournée par beforeLoad.
  const { email } = dashboardRoute.useRouteContext()
  const navigate = useNavigate()
  const [message, setMessage] = useState('')

  async function loadPrivate() {
    try {
      // Même si Dashboard est affiché, l'API vérifie à nouveau le JWT.
      const response = await requestWithRefresh('/api/private')

      if (response.status === 401) {
        // Le renouvellement a échoué : la connexion n'est plus valide.
        await navigate({ to: '/login', replace: true })
        return
      }

      const data = await response.json()
      setMessage(data.message)
    } catch { setMessage('API indisponible') }
  }

  async function logout() {
    try {
      const response = await fetch('/api/logout', { method: 'POST' })
      if (!response.ok) {
        setMessage('Déconnexion impossible')
        return
      }

      // Le cookie a été supprimé : retourner vers la page de connexion.
      await navigate({ to: '/login', replace: true })
    } catch { setMessage('API indisponible') }
  }

  return <>
    <h1>Dashboard privé</h1>
    <p>Utilisateur : {email}</p>
    <p>Attendez 30 secondes, puis relisez les données privées pour observer le renouvellement dans l’onglet Réseau.</p>
    <button onClick={loadPrivate}>Lire les données privées</button>{' '}
    <button onClick={logout}>Se déconnecter</button>
    <p role="status">{message}</p>
  </>
}

// 5. Déclaration des routes en JavaScript (pas de file-based routing).
const rootRoute = createRootRoute({
  component: Layout
})

const homeRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/',
  component: Home
})

const loginRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/login',
  component: Login
})

// La seule route protégée de cet exemple.
const dashboardRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/dashboard',

  beforeLoad: async () => {
    // Le navigateur transmet les cookies automatiquement.
    // Notre client renouvelle l'Access Token si nécessaire.
    const response = await requestWithRefresh('/api/me')

    // L'API a refusé la connexion : interrompre la navigation.
    if (response.status === 401) {
      throw redirect({ to: '/login', replace: true })
    }

    // Une panne de l'API ne signifie pas que le JWT est invalide.
    if (!response.ok) {
      throw new Error('Impossible de vérifier la connexion')
    }

    // Transmettre les informations au contexte de la route.
    const { email } = await response.json()
    return { email }
  },

  component: Dashboard,
  errorComponent: () => <p role="alert">Impossible de vérifier la connexion. <Link to="/">Retour à l'accueil</Link></p>
})

// 6. Construire l'arbre et le routeur.
const routeTree = rootRoute.addChildren([
  homeRoute,
  loginRoute,
  dashboardRoute
])

const router = createRouter({ routeTree, basepath: '/exercices/10' })

// 7. Le routeur affiche désormais le composant correspondant à l'URL.
createRoot(document.getElementById('root')).render(
  <RouterProvider router={router} />
)
