import * as ReactDOM from 'react-dom/client'
import React from 'react'
const products = Array.from({ length: 20000 }, (_, index) => ({
  id: index + 1,
  title: ['Clavier', 'Souris', 'Casque', 'Écran'][index % 4] + ' · ' + (index + 1)
}))

function searchProducts(query) {
  console.count('Calcul du filtre')
  const term = query.trim().toLowerCase()
  return products.filter(product => product.title.toLowerCase().includes(term))
    .sort((a, b) => a.title.localeCompare(b.title))
}

function Catalog() {
  const [query, setQuery] = React.useState('')
  const [dark, setDark] = React.useState(false)
  const results = searchProducts(query)

  return <main style={{ background: dark ? '#203b36' : '#f7f8f2',
    color: dark ? 'white' : '#203b36', padding: '10px', borderRadius: '12px' }}>
    <label htmlFor="product">Chercher un produit</label>
    <div>
      <input id="product" value={query} onChange={event => setQuery(event.target.value)} />
      <button onClick={() => setDark(!dark)}>{dark ? 'Thème clair' : 'Thème sombre'}</button>
    </div>
    <strong>{results.length} résultat(s)</strong>
    <p>{results.slice(0, 3).map(product => product.title).join(' / ')}</p>
  </main>
}

ReactDOM.createRoot(document.getElementById('root')).render(<Catalog />)
