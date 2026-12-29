import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { useRouter } from '@tanstack/react-router'

export function createAuth() {
  let token = null

  async function login(credentials) {
    const response = await fetch('/api/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(credentials),
    })
    if (!response.ok) return false
    token = (await response.json()).token
    return true
  }

  function request(path, { signal } = {}) {
    const url = new URL(path, window.location.origin)
    if (url.origin !== window.location.origin || !url.pathname.startsWith('/api/')) {
      throw new Error('Adresse hors de l’API locale')
    }
    return fetch(url, {
      signal,
      headers: token ? { Authorization: 'Bearer ' + token } : {},
    })
  }

  async function currentUser() {
    if (!token) return null
    const response = await request('/api/session')
    if (response.status === 401) return null
    if (!response.ok) throw new Error('Session indisponible')
    return response.json()
  }

  function logout() {
    token = null
  }

  return { login, request, currentUser, logout }
}

const credentials = z.object({
  username: z.string().trim().min(1, 'Indiquez le compte.'),
  code: z.string().min(1, 'Indiquez le code.'),
})

export function Login() {
  const router = useRouter()
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm({ resolver: zodResolver(credentials) })

  async function submit(values) {
    try {
      const connected = await router.options.context.auth.login(values)
      if (!connected) {
        setError('root', { message: 'Identifiants incorrects.' })
        return
      }
      await router.navigate({ to: '/dashboard', replace: true })
    } catch {
      setError('root', { message: 'Connexion indisponible.' })
    }
  }

  return (
    <main>
      <h1>Connexion</h1>
      <p>Comptes fictifs · prof ou visiteur · Code atelier</p>
      <form onSubmit={handleSubmit(submit)}>
        <label>
          Compte
          <input autoComplete="username" {...register('username')} />
        </label>
        <label>
          Code
          <input type="password" autoComplete="current-password" {...register('code')} />
        </label>
        <p role="alert">
          {errors.username?.message || errors.code?.message || errors.root?.message}
        </p>
        <button disabled={isSubmitting}>Se connecter</button>
      </form>
    </main>
  )
}
