import { useEffect, useState } from 'react'

// TODO Répartir les responsabilités de ce composant sans changer son comportement.
export default function App() {
  const [students, setStudents] = useState([])
  const [query, setQuery] = useState('')
  const [failed, setFailed] = useState(false)
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    let active = true
    fetch('/exercices/30/eleves.json')
      .then(response => {
        if (!response.ok) throw new Error('Lecture impossible')
        return response.json()
      })
      .then(list => {
        if (active) setStudents(list)
      })
      .catch(() => {
        if (active) setFailed(true)
      })
    return () => { active = false }
  }, [attempt])

  return <main>
    <h1>Progression</h1>
    <label>Chercher un étudiant
      <input value={query} onChange={event => setQuery(event.target.value)} />
    </label>
    {failed && <p role="alert">Lecture impossible.
      <button onClick={() => {
        setFailed(false)
        setAttempt(attempt + 1)
      }}>Réessayer</button>
    </p>}
    {students.map(student => {
      if (!student.name.toLowerCase().startsWith(query.toLowerCase())) return null
      return <section key={student.id}>
        <p>{student.name} · {student.completed} / 5</p>
        <button disabled={student.completed >= 5} onClick={() => {
          const updated = structuredClone(students)
          updated.find(row => row.id === student.id).completed++
          setStudents(updated)
        }}>Valider pour {student.name}</button>
      </section>
    })}
  </main>
}
