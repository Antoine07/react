import { createRootRoute, Outlet } from '@tanstack/react-router'

function Layout() {
  return (
    <main>
      <h1>Monty Hall</h1>
      <Outlet />
    </main>
  )
}

const rootRoute = createRootRoute({
  component: Layout,
  notFoundComponent: () => <p>Page à créer</p>,
})

export const routeTree = rootRoute.addChildren([])
