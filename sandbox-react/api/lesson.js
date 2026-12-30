import express from 'express'
import cookieParser from 'cookie-parser'
import { randomBytes } from 'node:crypto'
import { SignJWT, jwtVerify } from 'jose'

// Chaque exercice utilise une clé et des cookies distincts. Les comptes sont fictifs et locaux.
export function createLessonApi(basepath, addRoutes, withRouter = false, withRefresh = false) {
  const app = express()
  const secret = randomBytes(32)
  const cookieOptions = { httpOnly: true, sameSite: 'strict', path: basepath + '/api' }
  const cookieName = 'lesson' + basepath.split('/').at(-1)

  app.use((req, res, next) => {
    res.set('Cache-Control', 'no-store')
    if (req.method === 'POST') {
      const host = req.get('host')
      if (!/^(localhost|127\.0\.0\.1|\[::1\])(:\d+)?$/.test(host) ||
        req.get('origin') !== 'http://' + host) {
        return res.status(403).json({ message: 'Origine refusée' })
      }
    }
    next()
  })
  app.use(express.json({ limit: '2kb' }))
  app.use(cookieParser())

  const accessSeconds = withRefresh ? 30 : 900
  const refreshMs = 7 * 24 * 60 * 60 * 1000
  const refreshName = cookieName + '_refresh'
  const sessions = new Map()

  async function sendAccessCookie(res, email) {
    const token = await new SignJWT({})
      .setProtectedHeader({ alg: 'HS256' })
      .setSubject(email)
      .setExpirationTime(accessSeconds + 's')
      .sign(secret)
    res.cookie(cookieName, token, { ...cookieOptions, maxAge: accessSeconds * 1000 })
  }

  if (withRefresh) {
    app.post('/api/refresh', async (req, res) => {
      const key = req.cookies[refreshName]
      const session = sessions.get(key)
      if (!session || session.expiresAt <= Date.now()) {
        sessions.delete(key)
        return res.status(401).json({ message: 'Veuillez vous reconnecter' })
      }
      await sendAccessCookie(res, session.email)
      res.json({ message: 'JWT renouvelé' })
    })
  }

  app.post('/api/login', async (req, res) => {
    const { email, password } = req.body ?? {}
    if (email !== 'demo@example.com' || password !== 'Demo123456!') {
      return res.status(401).json({ message: 'Identifiants incorrects' })
    }
    if (withRefresh) {
      sessions.delete(req.cookies[refreshName])
      const key = randomBytes(32).toString('hex')
      sessions.set(key, { email, expiresAt: Date.now() + refreshMs })
      res.cookie(refreshName, key, { ...cookieOptions, maxAge: refreshMs })
    }
    await sendAccessCookie(res, email)
    res.json({ message: 'Connexion réussie' })
  })

  async function requireAuth(req, res, next) {
    try {
      const { payload } = await jwtVerify(req.cookies[cookieName], secret, {
        algorithms: ['HS256'], requiredClaims: ['sub', 'exp']
      })
      req.user = payload.sub
    } catch {
      return res.status(401).json({ message: 'Connexion nécessaire' })
    }
    next()
  }

  app.get('/api/public', (req, res) => res.json({ message: 'Bonjour à tous' }))
  if (withRouter) {
    app.get('/api/me', requireAuth, (req, res) => res.json({ email: req.user }))
    app.get('/api/private', requireAuth, (req, res) => {
      res.json({ message: 'Bonjour ' + req.user + ', vous êtes connecté' })
    })
  }
  addRoutes?.(app, requireAuth)
  app.post('/api/logout', (req, res) => {
    if (withRefresh) {
      sessions.delete(req.cookies[refreshName])
      res.clearCookie(refreshName, cookieOptions)
    }
    res.clearCookie(cookieName, cookieOptions)
    res.json({ message: 'Déconnexion réussie' })
  })
  app.use((req, res) => res.status(404).json({ message: 'Ressource introuvable' }))
  return (req, res, next) => req.url.startsWith('/api/') ? app(req, res) : next()
}
