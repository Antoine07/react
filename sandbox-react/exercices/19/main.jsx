import { createRoot } from 'react-dom/client'
import { createRouter, RouterProvider } from '@tanstack/react-router'
import { routeTree } from './App.jsx'

const router = createRouter({
  routeTree,
  basepath: '/exercices/19',
  defaultNotFoundComponent: () => <p>Page introuvable</p>
})

createRoot(document.getElementById('root')).render(<RouterProvider router={router} />)
