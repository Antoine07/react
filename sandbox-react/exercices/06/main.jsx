import { createRoot } from 'react-dom/client'

const root = createRoot(document.getElementById('root'))

export const products = [
  { id: 'keyboard', name: 'Clavier', price: 50 },
  { id: 'mouse', name: 'Souris', price: 25 },
  { id: 'screen', name: 'Écran', price: 200 }
]

function Cart() {
  return <p>Panier · à créer</p>
}

root.render(<Cart />)
