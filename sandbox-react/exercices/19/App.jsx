import { useState, useEffect } from 'react'
import { Route, Routes, Link, useParams } from 'react-router'
function StudentProfile({ students }) {
  const { id } = useParams()
  const student = students.find(student => student.id === id)
  return <>
    <Link to="/">Retour à la liste</Link>
    {student ? <h1>{student.name} · {student.completed} / 5</h1>
      : <p>Étudiant introuvable</p>}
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
  // TODO Traiter l’attente, l’échec et la liste vide avant les routes.
  return <main>
    <Routes>
      <Route path="/" element={<ul>
        {(state.students ?? []).map(student =>
          <li key={student.id}><Link to={'/eleves/' + student.id}>{student.name}</Link></li>
        )}
      </ul>} />

      <Route path="/eleves/:id" element={<StudentProfile students={state.students ?? []} />} />
      <Route path="*" element={<p>Page introuvable</p>} />
    </Routes>
  </main>
}
