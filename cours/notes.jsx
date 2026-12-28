function Card({ student }) {
  const [note, setNote] = React.useState('')
  return <div>
    <label htmlFor={student.id}>{student.name} · note</label>
    <input id={student.id} value={note}
      onChange={event => setNote(event.target.value)} />
  </div>
}

function App() {
  const [students, setStudents] = React.useState([
    { id: 'ada', name: 'Ada', completed: 2 },
    { id: 'lin', name: 'Lin', completed: 0 }
  ])
  const total = students.reduce((sum, student) => sum + student.completed, 0)
  return <main>
    <strong>Total de la classe · {total}</strong>
    {students.map((student, index) =>
      <Card key={index} student={student} />
    )}
    <button onClick={() => setStudents([...students].reverse())}>Inverser les cartes</button>
  </main>
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />)
