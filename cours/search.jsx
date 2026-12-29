const cities = ['Lyon', 'Nantes', 'Nice']

function CitySearch() {
  const [query, setQuery] = React.useState('')
  const inputRef = React.useRef(null)
  const searchTerm = query.trim().toLowerCase()
  const results = cities.filter(city =>
    city.toLowerCase().includes(searchTerm)
  )
  const resultCount = results.length

  React.useEffect(() => {
    const previousTitle = document.title
    document.title = resultCount + (resultCount === 1 ? ' résultat' : ' résultats')
    return () => { document.title = previousTitle }
  }, [resultCount])

  function clearSearch() {
    setQuery('')
    inputRef.current?.focus()
  }

  return <main>
    <label htmlFor="search">Chercher une ville</label>
    <div>
      <input id="search" ref={inputRef} value={query}
        onChange={event => setQuery(event.target.value)} />
      <button onClick={clearSearch}>Effacer</button>
    </div>
    <p role="status">{resultCount === 0 ? 'Aucun résultat' :
      resultCount + (resultCount === 1 ? ' résultat' : ' résultats')}</p>
    <ul>{results.map(city => <li key={city}>{city}</li>)}</ul>
  </main>
}

ReactDOM.createRoot(document.getElementById('root')).render(<CitySearch />)
