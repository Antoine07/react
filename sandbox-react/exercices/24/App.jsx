import { createContext, useContext, useState, useRef, useEffect } from 'react'
import { createRootRoute, createRoute, Link, Navigate, Outlet } from '@tanstack/react-router'
import Counter from './Counter.jsx'

const SessionContext = createContext(null)
const StudentsContext = createContext(null)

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
    <p>Comptes de travail · Utilisez prof ou visiteur avec le code atelier.</p>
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

function App() {
  const [token, setToken] = useState(null)
  const [expired, setExpired] = useState(false)
  function onLogin(value) {
    setExpired(false)
    setToken(value)
  }
  const session = { token, setToken, setExpired, onLogin }
  return <SessionContext value={session}>
    {expired && <p role="alert">Session expirée. Reconnectez-vous.</p>}
    {token && <button onClick={() => setToken(null)}>Se déconnecter</button>}
    <Outlet />
  </SessionContext>
}

function LoginPage() {
  const { token, onLogin } = useContext(SessionContext)
  if (token) return <Navigate to="/" replace />
  return <LoginForm onLogin={onLogin} />
}

function PrivatePage() {
  const { token, setToken, setExpired } = useContext(SessionContext)
  if (!token) return <Navigate to="/connexion" replace />
  return <Dashboard token={token} setToken={setToken} setExpired={setExpired} />
}

function StudentProfile() {
  const { students } = useContext(StudentsContext)
  const { id } = studentRoute.useParams()
  const student = students.find(student => student.id === id)
  return <>
    <Link to="/">Retour à la liste</Link>
    {student ? <h1>{student.name} · {student.completed} / 5</h1>
      : <p>Étudiant introuvable</p>}
  </>
}

function StudentList() {
  const { students, validateExercise, pending } = useContext(StudentsContext)
  const total = students.reduce((sum, student) => sum + student.completed, 0)
  return <>
    <h1>Total de la classe · {total}</h1>
    {students.map(student => <section key={student.id}>
      <Counter name={student.name} value={student.completed} increment={() => validateExercise(student.id)} pending={pending} />
      <Link to="/eleves/$id" params={{ id: student.id }}>Voir {student.name}</Link>
    </section>)}
  </>
}

function Dashboard({ token, setToken, setExpired }) {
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
    }).catch(() => {
      if (!signal.aborted) setState({ status: 'error' })
    })
    return () => request.abort()
  }, [token, retryCount, setToken, setExpired])

  function reloadStudents() {
    setRetryCount(count => count + 1)
  }

  function validateExercise(id) {
    setState(previous => ({
      ...previous,
      students: previous.students.map(student => student.id === id
        ? { ...student, completed: Math.min(5, student.completed + 1) } : student)
    }))
  }

  if (state.status === 'loading') return <p role="status">Chargement…</p>
  if (state.status === 'forbidden') return <p role="alert">Accès refusé.</p>
  if (state.status === 'error') return <p role="alert">Accès refusé ou données indisponibles.
    <button onClick={reloadStudents}>Réessayer</button></p>
  if (!state.students.length) return <p>Aucune inscription.</p>
  return <main>
    {state.error && <p role="alert">Enregistrement incertain.
      <button onClick={reloadStudents}>Recharger la liste</button></p>}
    <StudentsContext value={{
      students: state.students, validateExercise, pending: state.pending || state.error
    }}>
      <Outlet />
    </StudentsContext>
  </main>
}

const rootRoute = createRootRoute({ component: App })
const loginRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/connexion',
  component: LoginPage
})
const privateRoute = createRoute({
  getParentRoute: () => rootRoute,
  id: 'private',
  component: PrivatePage
})
const listRoute = createRoute({
  getParentRoute: () => privateRoute,
  path: '/',
  component: StudentList
})
const studentRoute = createRoute({
  getParentRoute: () => privateRoute,
  path: '/eleves/$id',
  component: StudentProfile
})

export const routeTree = rootRoute.addChildren([
  loginRoute,
  privateRoute.addChildren([listRoute, studentRoute])
])
