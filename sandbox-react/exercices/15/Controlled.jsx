import { useState } from 'react'

export default function Controlled() {
  const [name, setName] = useState('')
  const [confirmed, setConfirmed] = useState('')

  function handleSubmit(event) {
    event.preventDefault()
    setConfirmed(name.trim())
  }

  return <form onSubmit={handleSubmit}>
    <label>Prénom
      <input value={name} onChange={event => setName(event.target.value)} />
    </label>
    <p>Aperçu · {name}</p>
    <button>Confirmer</button>
    <p role="status">Dernière confirmation · {confirmed || 'aucune'}</p>
  </form>
}
