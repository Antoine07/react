import { useState } from 'react'
import { createRoot } from 'react-dom/client'

// Chaque application dispose de son propre préfixe dans le serveur de développement.
const basepath = '/exercices/21B'
function apiFetch(path, options) {
  return fetch(basepath + path, options)
}

function App() {
  const [email, setEmail] = useState('demo@example.com')
  const [password, setPassword] = useState('')
  const [message, setMessage] = useState('')

  // Effectue une requête et affiche le statut HTTP ainsi que le message.
  async function request(url, options = {}) {
    try {
      const response = await apiFetch(url, {
        credentials: 'same-origin', // Le navigateur envoie le cookie JWT.
        ...options
      })
      const data = await response.json()
      setMessage(response.status + ' — ' + (data.message ?? JSON.stringify(data)))
    } catch {
      setMessage('API indisponible')
    }
  }

  // Envoyer les identifiants à l'API.
  function login(event) {
    event.preventDefault()
    request('/api/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password })
    })
  }

  return (
    <main>
      <h1>Comprendre le JWT</h1>

      <form onSubmit={login}>
        <label>
          E-mail
          <input type="email" value={email} required
            onChange={event => setEmail(event.target.value)} />
        </label>
        <label>
          Mot de passe
          <input type="password" value={password} required
            onChange={event => setPassword(event.target.value)} />
        </label>
        <button type="submit">Se connecter</button>
      </form>

      <hr />

      <button onClick={() => request('/api/public')}>
        Public
      </button>

      <button onClick={() => request('/api/private')}>
        Privé
      </button>

      <button onClick={() => request('/api/logout', { method: 'POST' })}>
        Se déconnecter
      </button>

      <p role="status">{message}</p>
    </main>
  )
}

createRoot(document.getElementById('root')).render(<App />)
