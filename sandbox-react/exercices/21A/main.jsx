import { createRoot } from 'react-dom/client'
import { createRouter, RouterProvider } from '@tanstack/react-router'
import { routeTree } from './App.jsx'

const router = createRouter({ routeTree, basepath: '/exercices/21A' })
createRoot(document.getElementById('root')).render(<RouterProvider router={router} />)
