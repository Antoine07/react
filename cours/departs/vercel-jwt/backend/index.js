import express from 'express'
import cookieParser from 'cookie-parser'
import { SignJWT, jwtVerify } from 'jose'

const app = express()
const { JWT_SECRET, FRONTEND_ORIGIN, DEMO_PASSWORD } = process.env
const emailDemo = 'demo@example.com'

// Le TP utilise un compte fictif et une clé de 32 octets représentée en hexadécimal.
const secret = /^[a-f0-9]{64}$/i.test(JWT_SECRET ?? '')
  ? new TextEncoder().encode(JWT_SECRET)
  : null
const cookie = {
  httpOnly: true,
  secure: FRONTEND_ORIGIN !== 'http://localhost:5189',
  sameSite: 'lax',
  path: '/api'
}

app.use(express.json({ limit: '4kb' }))
app.use(cookieParser())
app.use('/api', (req, res, next) => {
  res.set('Cache-Control', 'private, no-store')
  next()
})

// Cette route permet de tester le déploiement même avant de configurer le JWT.
app.get('/api/hello', (req, res) => {
  res.json({ message: 'Bonjour !' })
})

app.use('/api', (req, res, next) => {
  if (!secret || !FRONTEND_ORIGIN || !DEMO_PASSWORD) {
    return res.status(503).json({ message: 'Configuration de connexion incomplète' })
  }
  if (req.method === 'POST' && req.get('Origin') !== FRONTEND_ORIGIN) {
    return res.status(403).json({ message: 'Origine refusée' })
  }
  next()
})

app.post('/api/login', async (req, res) => {
  const { email, password } = req.body ?? {}
  if (email !== emailDemo || password !== DEMO_PASSWORD) {
    return res.status(401).json({ message: 'Identifiants incorrects' })
  }

  const token = await new SignJWT({})
    .setProtectedHeader({ alg: 'HS256' })
    .setSubject(email)
    .setExpirationTime('15m')
    .sign(secret)

  res.cookie('token', token, { ...cookie, maxAge: 15 * 60 * 1000 })
  res.json({ message: 'Connexion réussie' })
})

// L’API vérifie les droits à chaque requête, même en dehors de React.
async function requireAuth(req, res, next) {
  try {
    const { payload } = await jwtVerify(req.cookies.token, secret, {
      algorithms: ['HS256'],
      requiredClaims: ['sub', 'exp']
    })
    req.user = payload.sub
  } catch {
    return res.status(401).json({ message: 'Connexion nécessaire' })
  }
  next()
}

app.get('/api/me', requireAuth, (req, res) => {
  res.json({ email: req.user })
})

app.get('/api/private', requireAuth, (req, res) => {
  res.json({ message: 'Bonjour ' + req.user + ', vous êtes connecté' })
})

app.post('/api/logout', (req, res) => {
  res.clearCookie('token', cookie)
  res.sendStatus(204)
})

export default app
