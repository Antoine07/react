import { createRootRoute, createRoute, Outlet } from '@tanstack/react-router'
import { TanStackRouterDevtools } from '@tanstack/react-router-devtools'

const articles = [
  { id: 'lisbonne', title: 'Lisbonne', body: 'Le tram grimpe vers le belvédère.' },
  { id: 'porto', title: 'Porto', body: 'Les quais longent le Douro.' },
  { id: 'sintra', title: 'Sintra', body: 'Un sentier rejoint le palais.' }
]

function Layout() {
  return <main>
    <h1>Carnet de voyage</h1>
    <Outlet />
    <TanStackRouterDevtools initialIsOpen={false} />
  </main>
}

function Home() {
  return <p>{articles.length} articles à découvrir</p>
}

const rootRoute = createRootRoute({ component: Layout })
const homeRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/',
  component: Home
})

export const routeTree = rootRoute.addChildren([homeRoute])
