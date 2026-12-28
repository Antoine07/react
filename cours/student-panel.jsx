function StudentPanel({ label, visible }) {
  const [query, setQuery] = React.useState('')

  if (!visible) return null

  return (
    <label>
      {label}
      <input value={query} onChange={event => setQuery(event.target.value)} />
    </label>
  )
}

function App() {
  const [visible, setVisible] = React.useState(true)

  return (
    <main>
      <button onClick={() => setVisible(!visible)}>
        {visible ? 'Masquer les champs' : 'Réafficher les champs'}
      </button>
      <div>
        <StudentPanel label="A · Reste monté" visible={visible} />
        {visible && <StudentPanel label="B · Est retiré" visible={true} />}
      </div>
    </main>
  )
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />)
