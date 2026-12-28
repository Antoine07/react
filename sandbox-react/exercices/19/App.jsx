import { useState, useRef, useEffect } from 'react'
import { Route, Routes, Link, useParams } from 'react-router'
import Counter from './Counter.jsx'

function filterStudents(students, query) {
  const searchTerm = query.trim().toLowerCase()
  return students.filter(student => student.name.toLowerCase().includes(searchTerm))
}

function StudentProfile({ students }) {
  const { id } = useParams()
  const student = students.find(student => student.id === id)
  return <>
    <Link to="/">Retour à la liste</Link>
    {student ? <h1>{student.name} · {student.completed} / 5</h1>
      : <p>Étudiant introuvable</p>}
  </>
}

function StudentList({ students, query, setQuery, validateExercise }) {
  const inputRef = useRef(null)
  const visibleStudents = filterStudents(students, query)
  const resultCount = visibleStudents.length
  const total = students.reduce((sum, student) => sum + student.completed, 0)
  useEffect(() => {
    const previousTitle = document.title
    document.title = resultCount + ' résultat(s)'
    return () => { document.title = previousTitle }
  }, [resultCount])
  return <>
    <h1>Total de la classe · {total}</h1>
    <label>Chercher un étudiant
      <input ref={inputRef} value={query} onChange={event => setQuery(event.target.value)} />
    </label>
    <button onClick={() => { setQuery(''); inputRef.current?.focus() }}>Effacer</button>
    <p role="status">{resultCount ? resultCount + ' résultat(s)' : 'Aucun résultat. Effacez le filtre.'}</p>
    {visibleStudents.map(student => <section key={student.id}>
      <Counter name={student.name} value={student.completed} increment={() => validateExercise(student.id)} />
      <Link to={'/eleves/' + student.id}>Voir {student.name}</Link>
    </section>)}
  </>
}

async function fetchStudents(signal) {
  const response = await fetch('/exercices/19/eleves.json', { signal })
  if (!response.ok) throw new Error('HTTP ' + response.status)
  const list = await response.json()
  if (!Array.isArray(list)) throw new Error('Liste attendue')
  return list
}

export default function App() {
  const [query, setQuery] = useState('')
  const [state, setState] = useState({ status: 'loading' })
  useEffect(() => {
    const request = new AbortController()
    fetchStudents(request.signal)
      .then(students => {
        if (!request.signal.aborted) setState({ status: 'success', students })
      })
      .catch(() => {
        if (!request.signal.aborted) setState({ status: 'error' })
      })
    return () => request.abort()
  }, [])
  function validateExercise(id) {
    setState(previous => ({
      ...previous,
      students: previous.students.map(student => student.id === id
        ? { ...student, completed: Math.min(5, student.completed + 1) } : student)
    }))
  }
  // TODO Traiter l’attente, l’échec et la liste vide avant les routes.
  return <main>
    <Routes>
      <Route path="/" element={<StudentList students={state.students ?? []} query={query}
        setQuery={setQuery} validateExercise={validateExercise} />} />
      <Route path="/eleves/:id" element={<StudentProfile students={state.students ?? []} />} />
      <Route path="*" element={<p>Page introuvable</p>} />
    </Routes>
  </main>
}
