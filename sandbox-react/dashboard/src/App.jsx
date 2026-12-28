import { useState, useRef, useEffect } from 'react'
import { Route, Routes, Link, useParams, Navigate } from 'react-router'
import Counter from './Counter.jsx'

async function http(path, { token, signal, method = 'GET', body } = {}) {
  const headers = {}
  if (token) headers.Authorization = 'Bearer ' + token
  if (body) headers['Content-Type'] = 'application/json'
  const response = await fetch('/api' + path, {
    method, signal, headers, body: JSON.stringify(body)
  })
  if (!response.ok) {
    const error = new Error('HTTP ' + response.status)
    error.status = response.status
    throw error
  }
  return response.json()
}

function filterStudents(students, query) {
  const searchTerm = query.trim().toLowerCase()
  return students.filter(student => student.name.toLowerCase().includes(searchTerm))
}

function LoginForm({ onLogin }) {
  const [username, setUsername] = useState('')
  const [code, setCode] = useState('')
  const [error, setError] = useState('')
  const [pending, setPending] = useState(false)
  async function handleSubmit(event) {
    event.preventDefault()
    if (!username.trim() || !code) return setError('Complétez les deux champs.')
    setError('')
    setPending(true)
    try {
      const { token } = await http('/login', {
        method: 'POST', body: { username: username.trim(), code }
      })
      onLogin(token)
    } catch (error) {
      setError(error.status === 401 ? 'Identifiants incorrects.' : 'Connexion indisponible.')
    } finally {
      setPending(false)
    }
  }
  return <main>
    <h1>Suivi des exercices</h1>
    <p>Démo locale · Utilisez prof ou visiteur avec le code atelier.</p>
    <form onSubmit={handleSubmit}>
      <label>Identifiant<input autoComplete="username" value={username}
        onChange={event => setUsername(event.target.value)} /></label>
      <label>Code<input type="password" autoComplete="current-password" value={code}
        onChange={event => setCode(event.target.value)} /></label>
      <button disabled={pending}>{pending ? 'Connexion…' : 'Se connecter'}</button>
      {error && <p role="alert">{error}</p>}
    </form>
  </main>
}

export default function App() {
  const [token, setToken] = useState(null)
  const [expired, setExpired] = useState(false)
  function onLogin(value) {
    setExpired(false)
    setToken(value)
  }
  return <>
    {expired && <p role="alert">Session expirée. Reconnectez-vous.</p>}
    {token && <button onClick={() => setToken(null)}>Se déconnecter</button>}
    <Routes>
      <Route path="/connexion" element={token
        ? <Navigate to="/" replace /> : <LoginForm onLogin={onLogin} />} />
      <Route path="*" element={token
        ? <Dashboard token={token} setToken={setToken} setExpired={setExpired} />
        : <Navigate to="/connexion" replace />} />
    </Routes>
  </>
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

function StudentList({ students, query, setQuery, validateExercise, pending }) {
  const inputRef = useRef(null)
  const visibleStudents = filterStudents(students, query)
  const resultCount = visibleStudents.length
  const total = students.reduce((sum, student) => sum + student.completed, 0)
  useEffect(() => {
    const previousTitle = document.title
    document.title = resultCount + ' résultat(s)'
    return () => { document.title = previousTitle }
  }, [resultCount])
  return <>
    <h1>Total de la classe · {total}</h1>
    <label>Chercher un étudiant
      <input ref={inputRef} value={query} onChange={event => setQuery(event.target.value)} />
    </label>
    <button onClick={() => { setQuery(''); inputRef.current?.focus() }}>Effacer</button>
    <p role="status">{resultCount ? resultCount + ' résultat(s)' : 'Aucun résultat. Effacez le filtre.'}</p>
    {visibleStudents.map(student => <section key={student.id}>
      <Counter name={student.name} value={student.completed} increment={() => validateExercise(student.id)} pending={pending} />
      <Link to={'/eleves/' + student.id}>Voir {student.name}</Link>
    </section>)}
  </>
}

function Dashboard({ token, setToken, setExpired }) {
  const [query, setQuery] = useState('')
  const [state, setState] = useState({ status: 'loading' })
  const [retryCount, setRetryCount] = useState(0)
  const controller = useRef(null)

  useEffect(() => {
    const request = new AbortController()
    controller.current = request
    const { signal } = request
    setState({ status: 'loading' })
    http('/eleves', { token, signal }).then(students => {
      if (!Array.isArray(students)) throw new Error('Liste attendue')
      if (!signal.aborted) setState({ status: 'success', students })
    }).catch(error => {
      if (signal.aborted) return
      if (error.status === 401) {
        setExpired(true)
        setToken(null)
      } else setState({ status: error.status === 403 ? 'forbidden' : 'error' })
    })
    return () => request.abort()
  }, [token, retryCount, setToken, setExpired])

  function reloadStudents() {
    setRetryCount(count => count + 1)
  }

  async function validateExercise(id) {
    const { signal } = controller.current
    setState(previous => ({ ...previous, pending: true }))
    try {
      const updated = await http('/eleves/' + encodeURIComponent(id) + '/validation',
        { token, method: 'POST', signal })
      if (!signal.aborted) setState(previous => ({
        ...previous, pending: false,
        students: previous.students.map(student => student.id === id ? updated : student)
      }))
    } catch (error) {
      if (signal.aborted) return
      if (error.status === 401) {
        setExpired(true)
        setToken(null)
      } else if (error.status === 403) {
        setState({ status: 'forbidden' })
      } else {
        setState(previous => ({ ...previous, pending: false, error: true }))
      }
    }
  }

  if (state.status === 'loading') return <p role="status">Chargement…</p>
  if (state.status === 'forbidden') return <p role="alert">Accès refusé.</p>
  if (state.status === 'error') return <p role="alert">Données indisponibles.
    <button onClick={reloadStudents}>Réessayer</button></p>
  if (!state.students.length) return <p>Aucune inscription.</p>
  return <main>
    {state.error && <p role="alert">Enregistrement incertain.
      <button onClick={reloadStudents}>Recharger la liste</button></p>}
    <Routes>
      <Route path="/" element={<StudentList students={state.students} query={query}
        setQuery={setQuery} validateExercise={validateExercise} pending={state.pending || state.error} />} />
      <Route path="/eleves/:id" element={<StudentProfile students={state.students} />} />
      <Route path="*" element={<p>Page introuvable. <Link to="/">Retour</Link></p>} />
    </Routes>
  </main>
}
