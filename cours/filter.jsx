const students = [
  { id: 'ada', name: 'Ada', completed: 2 },
  { id: 'lin', name: 'Lin', completed: 0 }
]

function StudentList() {
  const [query, setQuery] = React.useState('')
  const [showScores, setShowScores] = React.useState(false)
  const visibleStudents = React.useMemo(() => {
    const term = query.trim().toLowerCase()
    return students.filter(student => student.name.toLowerCase().includes(term))
  }, [query])

  return <main>
    <label htmlFor="search">Chercher un étudiant</label>
    <div>
      <input id="search" value={query}
        onChange={event => setQuery(event.target.value)} />
      <button onClick={() => setShowScores(!showScores)}>
        {showScores ? 'Masquer les scores' : 'Voir les scores'}
      </button>
    </div>
    <ul>{visibleStudents.map(student =>
      <li key={student.id}>
        {student.name}{showScores && ' · ' + student.completed + ' / 5'}
      </li>
    )}</ul>
    {!visibleStudents.length && <p>Aucun résultat</p>}
  </main>
}

ReactDOM.createRoot(document.getElementById('root')).render(<StudentList />)
