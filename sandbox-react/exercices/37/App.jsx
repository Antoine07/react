import { createRootRoute, createRoute } from '@tanstack/react-router'
import { books } from '../../api/books.js'

function Catalog() {
  return (
    <main>
      <h1>Librairie</h1>
      <p>Livres disponibles · {books.length}</p>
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
