import { useState } from 'react'
import { createRoot } from 'react-dom/client'
import { areAmicable } from './model.js'

function App() {
  const [message, setMessage] = useState('')

  function check(event) {
    event.preventDefault()
    const fields = new FormData(event.currentTarget)
    const result = areAmicable(Number(fields.get('a')), Number(fields.get('b')))
    setMessage(result === null ? 'Fonction à compléter' : result ? 'Amicaux' : 'Non amicaux')
  }

  return (
    <main>
      <h1>Nombres amicaux</h1>
      <form onSubmit={check} onChange={() => setMessage('')}>
        <label>Premier nombre <input type="number" name="a" min="1" max="10000" required defaultValue="220" /></label>
        <label>Second nombre <input type="number" name="b" min="1" max="10000" required defaultValue="284" /></label>
        <button>Vérifier</button>
        <output>{message}</output>
      </form>
    </main>
  )
}

createRoot(document.getElementById('root')).render(<App />)
