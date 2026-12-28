import { createRoot } from 'react-dom/client'

const root = createRoot(document.getElementById('root'))

function Counter() {
  return <p>Compteurs indépendants · à créer</p>
}

root.render(<Counter />)
