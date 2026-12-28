import { useState } from 'react'

export default function Manual() {
  const [name, setName] = useState('')
  const [error, setError] = useState('')
  const [confirmed, setConfirmed] = useState('')

  function handleSubmit(event) {
    event.preventDefault()
    const value = name.trim()
    if (value.length < 2) {
      setError('Saisissez au moins deux caractères.')
      return
    }
    setError('')
    setConfirmed(value)
  }

  return <form onSubmit={handleSubmit}>
    <label>Prénom
      <input aria-invalid={Boolean(error)} aria-describedby="error"
        value={name} onChange={event => setName(event.target.value)} />
    </label>
    <p id="error" role="alert">{error}</p>
    <button>Confirmer</button>
    <p role="status">Dernière confirmation · {confirmed || 'aucune'}</p>
  </form>
}
