const cities = ['Lyon', 'Nantes', 'Nice']

function CitySearch() {
  const [query, setQuery] = React.useState('')
  const searchTerm = query.trim().toLowerCase()
  const results = cities.filter(city =>
    city.toLowerCase().includes(searchTerm)
  )
  const resultCount = results.length

  return <main>
    <label htmlFor="search">Chercher une ville</label>
    <div>
      <input id="search" value={query}
        onChange={event => setQuery(event.target.value)} />
      <button onClick={() => setQuery('')}>Effacer</button>
    </div>
    <p role="status">{resultCount === 0 ? 'Aucun résultat' :
      resultCount + (resultCount === 1 ? ' résultat' : ' résultats')}</p>
    <ul>{results.map(city => <li key={city}>{city}</li>)}</ul>
  </main>
}

ReactDOM.createRoot(document.getElementById('root')).render(<CitySearch />)
