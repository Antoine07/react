import { useState } from 'react'
import { createRoot } from 'react-dom/client'
import {
  createMemoryHistory,
  createRootRoute,
  createRoute,
  createRouter,
  Link,
  Outlet,
  RouterProvider,
  useLocation,
  useNavigate,
} from '@tanstack/react-router'

// Cette fonction simule la réponse du serveur, sans requête réseau.
async function deleteProduct(simulateError) {
  await new Promise((resolve) => setTimeout(resolve, 1200))
  return { ok: !simulateError }
}

function Product() {
  const navigate = useNavigate()
  const [simulateError, setSimulateError] = useState(false)
  const [status, setStatus] = useState('idle')

  async function handleDelete() {
    setStatus('pending')
    const response = await deleteProduct(simulateError)

    if (!response.ok) {
      setStatus('error')
      return
    }

    navigate({ to: '/products', replace: true })
  }

  return (
    <article>
      <small>Produit n° 12</small>
      <h2>Carnet de voyage</h2>
      <label>
        <input
          type="checkbox"
          checked={simulateError}
          disabled={status === 'pending'}
          onChange={(event) => {
            setSimulateError(event.target.checked)
            setStatus('idle')
          }}
        />
        Simuler un refus du serveur
      </label>
      <button onClick={handleDelete} disabled={status === 'pending'}>
        {status === 'pending' ? 'Suppression en cours…' : 'Supprimer le produit'}
      </button>
      <p role="status" className={status}>
        {status === 'idle' && 'Essayez avec puis sans le refus du serveur.'}
        {status === 'pending' && 'En attente de la réponse. La fiche reste ouverte.'}
        {status === 'error' && 'Suppression refusée. Le produit est toujours disponible.'}
      </p>
    </article>
  )
}

function Products() {
  return (
    <article>
      <small>Catalogue</small>
      <h2>Liste des produits</h2>
      <p className="success">Suppression confirmée. Le carnet a été retiré de la liste.</p>
      <ul>
        <li>Stylo noir</li>
        <li>Crayon graphite</li>
      </ul>
      <Link to="/products/12" replace>
        Recommencer la simulation
      </Link>
    </article>
  )
}

// L’historique en mémoire permet d’ouvrir la démo comme un simple fichier HTML.
function Layout() {
  const { pathname } = useLocation()
  return (
    <main>
      <small>TanStack Router · Simulation locale</small>
      <h1>
        Quand appeler <code>navigate</code> ?
      </h1>
      <div className="address">
        Route actuelle <code>{pathname}</code>
      </div>
      <Outlet />
    </main>
  )
}

const rootRoute = createRootRoute({ component: Layout })
const productRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/products/12',
  component: Product,
})
const productsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/products',
  component: Products,
})
const router = createRouter({
  routeTree: rootRoute.addChildren([productRoute, productsRoute]),
  history: createMemoryHistory({ initialEntries: ['/products/12'] }),
})

createRoot(document.getElementById('root')).render(<RouterProvider router={router} />)
