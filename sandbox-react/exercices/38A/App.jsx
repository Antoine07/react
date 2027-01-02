import { createRootRoute } from '@tanstack/react-router'

const rootRoute = createRootRoute({
  notFoundComponent: () => <p>Page à créer</p>,
})

export const routeTree = rootRoute.addChildren([])
