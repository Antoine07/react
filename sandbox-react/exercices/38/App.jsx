import { createRootRoute, createRoute } from '@tanstack/react-router'

function Catalog() {
  return (
    <main>
      <h1>Librairie</h1>
      <p>Catalogue par genre à créer</p>
    </main>
  )
}

const rootRoute = createRootRoute()
const booksRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/books',
  component: Catalog,
})

export const routeTree = rootRoute.addChildren([booksRoute])
