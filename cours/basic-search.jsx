const students = [
  { id: 'ada', name: 'Ada', completed: 2 },
  { id: 'lin', name: 'Lin', completed: 0 }
]

function StudentSearch() {
  const [query, setQuery] = React.useState('')
  const searchTerm = query.trim().toLowerCase()
  const visibleStudents = students.filter(student =>
    student.name.toLowerCase().includes(searchTerm)
  )
  const total = students.reduce((sum, student) => sum + student.completed, 0)
  const resultCount = visibleStudents.length

  return <main>
    <label htmlFor="search">Chercher un étudiant</label>
    <div>
      <input id="search" value={query}
        onChange={event => setQuery(event.target.value)} />
      <button onClick={() => setQuery('')}>Effacer</button>
    </div>
    <p role="status">{resultCount === 0 ? 'Aucun résultat' :
      resultCount + (resultCount === 1 ? ' résultat' : ' résultats')}</p>
    <ul>{visibleStudents.map(student =>
      <li key={student.id}>{student.name} · {student.completed} / 5</li>
    )}</ul>
    <strong>Total de la classe · <output>{total}</output></strong>
  </main>
}

ReactDOM.createRoot(document.getElementById('root')).render(<StudentSearch />)
