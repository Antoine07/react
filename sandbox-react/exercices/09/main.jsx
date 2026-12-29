import { createRoot } from 'react-dom/client'

const root = createRoot(document.getElementById('root'))

function AddressForm() {
  return <p>Adresse de livraison · à créer</p>
}

root.render(<AddressForm />)
