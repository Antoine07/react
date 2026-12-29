import { createRootRoute, createRoute, Link } from '@tanstack/react-router'
import { Login } from '../../src/session.jsx'

// Le routeur fournit context.auth.currentUser(), context.auth.request(path)
// et context.auth.logout(). La session est conservée en mémoire.
function Dashboard() {
  return (
    <main>
      <h1>Tableau de bord</h1>
      <p>Statistiques et fiches à créer</p>
      <Link to="/connexion">Connexion</Link>
    </main>
  )
}

const rootRoute = createRootRoute()
const loginRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/connexion',
  component: Login,
})
const dashboardRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/dashboard',
  component: Dashboard,
})

export const routeTree = rootRoute.addChildren([loginRoute, dashboardRoute])
