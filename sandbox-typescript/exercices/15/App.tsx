import { QueryClient, QueryClientProvider } from '@tanstack/react-query'

const client = new QueryClient()

function Promotion() {
  return <h1>Promotion</h1>
}

export default function App() {
  return <QueryClientProvider client={client}><Promotion /></QueryClientProvider>
}
