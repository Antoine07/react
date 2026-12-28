import { useState } from 'react'
import { Route, Routes, Link, useParams } from 'react-router'
import Counter from './Counter.jsx'
import initialStudents from './eleves.json'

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

function StudentList({ students, validateExercise }) {
  // TODO Garder la recherche lorsque cette vue disparaît.
  const [query, setQuery] = useState('')
  const visibleStudents = filterStudents(students, query)
  const resultCount = visibleStudents.length
  const total = students.reduce((sum, student) => sum + student.completed, 0)
  return <>
    <h1>Total de la classe · {total}</h1>
    <label>Chercher un étudiant
      <input value={query} onChange={event => setQuery(event.target.value)} />
    </label>
    <button onClick={() => setQuery('')}>Effacer</button>
    <p role="status">{resultCount ? resultCount + ' résultat(s)' : 'Aucun résultat. Effacez le filtre.'}</p>
    {visibleStudents.map(student => <section key={student.id}>
      <Counter name={student.name} value={student.completed} increment={() => validateExercise(student.id)} />
      <Link to={'/eleves/' + student.id}>Voir {student.name}</Link>
    </section>)}
  </>
}

export default function App() {
  const [state, setState] = useState({ students: initialStudents })

  function validateExercise(id) {
    setState(previous => ({
      ...previous,
      students: previous.students.map(student => student.id === id
        ? { ...student, completed: Math.min(5, student.completed + 1) } : student)
    }))
  }
  return <main>
    <Routes>
      <Route path="/" element={<StudentList students={state.students} validateExercise={validateExercise} />} />
      <Route path="/eleves/:id" element={<StudentProfile students={state.students} />} />
      <Route path="*" element={<p>Page introuvable</p>} />
    </Routes>
  </main>
}
