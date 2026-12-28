const courses = Array.from({ length: 20000 }, (_, index) => ({
  id: index + 1,
  title: ['React', 'CSS', 'SQL', 'HTML'][index % 4] + ' · ' + (index + 1)
}))

function searchCourses(query) {
  console.count('Calcul du filtre')
  const term = query.trim().toLowerCase()
  return courses.filter(course => course.title.toLowerCase().includes(term))
    .sort((a, b) => a.title.localeCompare(b.title))
}

function Catalog() {
  const [query, setQuery] = React.useState('')
  const [dark, setDark] = React.useState(false)
  const results = searchCourses(query)

  return <main style={{ background: dark ? '#203b36' : '#f7f8f2',
    color: dark ? 'white' : '#203b36', padding: '10px', borderRadius: '12px' }}>
    <label htmlFor="course">Chercher un cours</label>
    <div>
      <input id="course" value={query} onChange={event => setQuery(event.target.value)} />
      <button onClick={() => setDark(!dark)}>{dark ? 'Thème clair' : 'Thème sombre'}</button>
    </div>
    <strong>{results.length} résultat(s)</strong>
    <p>{results.slice(0, 3).map(course => course.title).join(' / ')}</p>
  </main>
}

ReactDOM.createRoot(document.getElementById('root')).render(<Catalog />)
