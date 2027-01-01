import { useState } from 'react'
import { createRoot } from 'react-dom/client'
import {
  createRootRoute, createRoute, createRouter, Link, Outlet,
  redirect, RouterProvider, useNavigate
} from '@tanstack/react-router'
import App from './App.jsx'

function Layout() {
  return (
    <main>
      <nav>
        <Link to="/">Accueil</Link>{' · '}
        <Link to="/login">Connexion</Link>{' · '}
        <Link to="/dashboard">Tableau de bord</Link>
      </nav>
      <Outlet />
    </main>
  )
}

function Login() {
  const navigate = useNavigate()
  const [error, setError] = useState('')

  async function login(event) {
    event.preventDefault()
    const fields = new FormData(event.currentTarget)
    setError('')
    try {
      // La réponse dépose le cookie. Le JWT ne passe pas par le code React.
      const response = await fetch('/api/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(Object.fromEntries(fields))
      })
      const data = await response.json()
      if (!response.ok) return setError(data.message)
      await navigate({ to: '/dashboard', replace: true })
    } catch {
      setError('API indisponible')
    }
  }

  return (
    <form onSubmit={login}>
      <h1>Connexion</h1>
      <label>E-mail <input type="email" name="email" autoComplete="username"
        defaultValue="demo@example.com" required /></label>
      <label>Mot de passe <input type="password" name="password"
        autoComplete="current-password" required /></label>
      <button>Se connecter</button>
      {error && <p role="alert">{error}</p>}
    </form>
  )
}

function Dashboard() {
  const { email } = dashboardRoute.useRouteContext()
  const navigate = useNavigate()
  const [message, setMessage] = useState('')

  async function loadPrivate() {
    try {
      const response = await fetch('/api/private')
      if (response.status === 401) return navigate({ to: '/login', replace: true })
      if (!response.ok) throw new Error()
      const data = await response.json()
      setMessage(data.message)
    } catch {
      setMessage('Données indisponibles')
    }
  }

  async function logout() {
    try {
      const response = await fetch('/api/logout', { method: 'POST' })
      if (response.status !== 204) throw new Error()
      await navigate({ to: '/login', replace: true })
    } catch {
      setMessage('Déconnexion impossible')
    }
  }

  return (
    <>
      <h1>Tableau de bord</h1>
      <p>{email}</p>
      <button onClick={loadPrivate}>Lire les données privées</button>
      <button onClick={logout}>Se déconnecter</button>
      <p role="status">{message}</p>
    </>
  )
}

const rootRoute = createRootRoute({ component: Layout })
const homeRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/',
  component: App
})
const loginRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/login',
  component: Login
})
const dashboardRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/dashboard',
  async beforeLoad() {
    const response = await fetch('/api/me')
    if (response.status === 401) throw redirect({ to: '/login', replace: true })
    if (!response.ok) throw new Error('API indisponible')
    const { email } = await response.json()
    return { email }
  },
  component: Dashboard,
  errorComponent: () => <p role="alert">Impossible de vérifier la connexion.</p>
})

const routeTree = rootRoute.addChildren([homeRoute, loginRoute, dashboardRoute])
const router = createRouter({ routeTree })

createRoot(document.getElementById('root')).render(<RouterProvider router={router} />)
