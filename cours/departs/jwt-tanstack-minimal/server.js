import express from 'express'
import cookieParser from 'cookie-parser'
import { randomBytes } from 'node:crypto'
import { SignJWT, jwtVerify } from 'jose'

const app = express()

app.use(express.json()) // Lit le JSON envoyé par React.
app.use(cookieParser()) // Rend les cookies accessibles dans req.cookies.

// Clé secrète connue uniquement de l'API.
const secret = randomBytes(32)

// Compte fictif : aucune base de données pour cet exercice.
const emailDemo = 'demo@example.com'
const passwordDemo = 'Demo123456!'

// Options du cookie (HTTP local uniquement).
const cookieOptions = { httpOnly: true, sameSite: 'strict', path: '/' }

// Vérification simple de l'origine pour les deux POST.
// Le navigateur renseigne Origin automatiquement.
app.use('/api', (req, res, next) => {
  if (req.method === 'POST' && req.get('Origin') !== 'http://localhost:5174') {
    return res.status(403).json({ message: 'Origine refusée' })
  }
  next()
})

// 1. Connexion : vérifier les identifiants puis créer un JWT.
app.post('/api/login', async (req, res) => {
  const { email, password } = req.body || {}

  if (email !== emailDemo || password !== passwordDemo) {
    return res.status(401).json({ message: 'Identifiants incorrects' })
  }

  const token = await new SignJWT({})
    .setProtectedHeader({ alg: 'HS256' })
    .setSubject(email)
    .setExpirationTime('15m')
    .sign(secret)

  // Le navigateur enregistre le JWT sans que React puisse le lire.
  res.cookie('token', token, { ...cookieOptions, maxAge: 15 * 60 * 1000 })
  res.json({ message: 'Connexion réussie' })
})

// 2. Middleware : vérifier le JWT avant d'autoriser l'accès.
async function requireAuth(req, res, next) {
  try {
    const token = req.cookies.token
    const { payload } = await jwtVerify(token, secret, {
      algorithms: ['HS256'],
      requiredClaims: ['sub', 'exp']
    })

    req.user = payload.sub // E-mail authentifié.
    next() // Exécute la route privée.
  } catch {
    res.status(401).json({ message: 'Connexion nécessaire' })
  }
}

// 3. Route publique : aucune vérification du JWT.
app.get('/api/public', (req, res) => {
  res.json({ message: 'Bonjour à tous' })
})

// NEW : endpoint dédié à la garde de navigation de TanStack Router.
// Si le JWT est valide, l'API retourne l'identité ; sinon requireAuth répond 401.
app.get('/api/me', requireAuth, (req, res) => {
  res.set('Cache-Control', 'no-store')
  res.json({ email: req.user })
})

// 4. Route privée : requireAuth doit réussir avant l'exécution.
app.get('/api/private', requireAuth, (req, res) => {
  res.set('Cache-Control', 'no-store')
  res.json({ message: 'Bonjour ' + req.user + ', vous êtes connecté' })
})

// 5. Déconnexion : supprimer le cookie du navigateur.
app.post('/api/logout', (req, res) => {
  res.clearCookie('token', cookieOptions)
  res.json({ message: 'Déconnexion réussie' })
})

// API distincte du frontend React.
app.listen(3001, '127.0.0.1', () => {
  console.log('API : http://localhost:3001')
})
