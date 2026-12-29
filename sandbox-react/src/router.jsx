import { createRoot } from 'react-dom/client'
import { createRouter, RouterProvider } from '@tanstack/react-router'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { createAuth } from './session.jsx'

export function mount(routeTree, basepath) {
  const queryClient = new QueryClient({
    defaultOptions: { queries: { retry: false } },
  })
  const router = createRouter({
    basepath,
    routeTree,
    context: { auth: createAuth(), queryClient },
    defaultNotFoundComponent: () => <p>Page introuvable</p>,
    defaultErrorComponent: () => <p role="alert">Page indisponible. Réessayez.</p>,
  })
  createRoot(document.getElementById('root')).render(
    <QueryClientProvider client={queryClient}>
      <RouterProvider router={router} />
    </QueryClientProvider>,
  )
}
