import { useState, useRef, useEffect } from 'react'
import Counter from './Counter.jsx'

const initialStudents = [
  { id: 'ada', name: 'Ada', completed: 2 },
  { id: 'lin', name: 'Lin', completed: 0 }
]

export default function App() {
  const [students, setStudents] = useState(initialStudents)
  const [query, setQuery] = useState('')
  const inputRef = useRef(null)
  const searchTerm = query.trim().toLowerCase()
  const visibleStudents = students.filter(student =>
    student.name.toLowerCase().includes(searchTerm)
  )
  const resultCount = visibleStudents.length
  const total = visibleStudents.reduce((sum, student) => sum + student.completed, 0)
  useEffect(() => {
    const previousTitle = document.title
    document.title = resultCount + ' résultat(s)'
    return () => { document.title = previousTitle }
  }, [resultCount])

  function clearSearch() {
    setQuery('')
    // TODO Replacer le curseur.
  }

  function validateExercise(id) {
    setStudents(list => list.map(student => student.id === id
      ? { ...student, completed: Math.min(5, student.completed + 1) } : student))
  }

  return <main>
    <h1>Total de la classe · {total}</h1>
    <label htmlFor="search">Chercher un étudiant</label>
    <input id="search" ref={inputRef} value={query}
      onChange={event => setQuery(event.target.value)} />
    <button type="button" onClick={clearSearch}>Effacer</button>
    <p role="status">{resultCount ? resultCount + ' résultat(s)' : 'Aucun résultat. Effacez le filtre.'}</p>
    {visibleStudents.map(student => <Counter key={student.id} name={student.name}
      value={student.completed} increment={() => validateExercise(student.id)} />)}
  </main>
}
