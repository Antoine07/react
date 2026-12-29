import { useState } from 'react'
import Counter from './Counter.jsx'

const movies = ['Dune', 'Le Voyage de Chihiro', 'Interstellar']

export default function App() {
  const [query, setQuery] = useState('')
  const results = movies.filter(title =>
    title.toLowerCase().includes(query.trim().toLowerCase())
  )
  return <main>
    <h1>Films à l’affiche</h1>
    <label>Rechercher un film
      <input value={query} onChange={event => setQuery(event.target.value)} />
    </label>
    <Counter count={results.length} />
    <ul>{results.map(title => <li key={title}>{title}</li>)}</ul>
  </main>
}
