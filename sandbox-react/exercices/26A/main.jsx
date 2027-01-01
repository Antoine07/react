import { useEffect, useState } from 'react'
import { createRoot } from 'react-dom/client'

async function fetchCities(query, signal) {
  const response = await fetch('/api/cities?q=' + encodeURIComponent(query), { signal })
  if (!response.ok) throw new Error('HTTP ' + response.status)
  return response.json()
}

function App() {
  const [query, setQuery] = useState('')
  const [cities, setCities] = useState([])

  // Une réponse lente peut encore remplacer les résultats de la dernière saisie.
  useEffect(() => {
    if (!query) {
      setCities([])
      return
    }

    fetchCities(query).then(setCities).catch(console.error)
  }, [query])

  return (
    <main>
      <label>
        Ville
        <input value={query} onChange={event => setQuery(event.target.value)} />
      </label>
      <ul>{cities.map(city => <li key={city}>{city}</li>)}</ul>
    </main>
  )
}

createRoot(document.getElementById('root')).render(<App />)
