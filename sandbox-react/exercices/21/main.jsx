import * as ReactDOM from 'react-dom/client'
import React from 'react'
const DisplayContext = React.createContext('completed')

function StudentCard({ name }) {
  const [count, setCount] = React.useState(0)
  const mode = React.useContext(DisplayContext)
  const score = mode === 'completed' ? count : 5 - count
  return <section>
    <strong>{name}</strong>
    <output>{score}</output>
    <button disabled={count >= 5} onClick={() => setCount(count + 1)}>
      Valider pour {name}
    </button>
  </section>
}

function App() {
  const [mode, setMode] = React.useState('completed')
  const completed = mode === 'completed'
  return <main>
    <p>Exercices {completed ? 'validés' : 'restants'} sur 5</p>
    <DisplayContext.Provider value={mode}>
      <StudentCard name="Ada" />
      <StudentCard name="Lin" />
    </DisplayContext.Provider>
    <button onClick={() => setMode(completed ? 'remaining' : 'completed')}>
      {completed ? 'Voir le reste' : 'Voir les validations'}
    </button>
  </main>
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />)
