import express from 'express'
import cookieParser from 'cookie-parser'
import cors from 'cors'
import { randomBytes } from 'node:crypto'
import { SignJWT, jwtVerify } from 'jose'

const app = express()

// En Docker : l'origine publique du frontend, pas le nom du conteneur.
const origin = process.env.FRONTEND_ORIGIN || 'http://localhost:5174'

// CORS autorise React à lire les réponses, avec les cookies.
// Ce middleware doit précéder les routes et répondre aux OPTIONS (preflight).
app.use(cors({
  origin,
  credentials: true
}))

app.use(express.json())
app.use(cookieParser())

const secret = randomBytes(32) // Clé de signature, exclusivement côté serveur.

// Compte fictif : aucune base de données.
const emailDemo = 'demo@example.com'
const passwordDemo = 'Demo123456!'

// Durée courte pour observer l'expiration pendant le cours.
const ACCESS_SECONDS = 30
const REFRESH_MS = 7 * 24 * 60 * 60 * 1000

// Mémoire des Refresh Tokens (token -> { email, expiresAt }).
// Cette Map est locale au serveur et disparaît au redémarrage.
const refreshTokens = new Map()

// HTTP local : les deux ports localhost sont du même site.
// En production HTTPS, COOKIE_SECURE=true active l'attribut Secure.
const cookieOptions = {
  httpOnly: true,
  sameSite: 'strict',
  secure: process.env.COOKIE_SECURE === 'true',
  path: '/api'
}

// Contrôle d'origine des POST et absence de cache pour les réponses API.
app.use('/api', (req, res, next) => {
  res.set('Cache-Control', 'no-store')
  if (req.method === 'POST' && req.get('Origin') !== origin) {
    return res.status(403).json({ message: 'Origine refusée' })
  }
  next()
})

// 1. Une seule responsabilité : créer et signer un JWT.
// La fonction ne connaît ni Express, ni req, ni res.
function createAccessToken(email) {
  return new SignJWT({})
    .setProtectedHeader({ alg: 'HS256' })
    .setSubject(email)
    .setExpirationTime(ACCESS_SECONDS + 's')
    .sign(secret)
}

// 2. Connexion : vérifier les identifiants puis émettre les deux cookies.
app.post('/api/login', async (req, res) => {
  const { email, password } = req.body || {}

  if (email !== emailDemo || password !== passwordDemo) {
    return res.status(401).json({ message: 'Identifiants incorrects' })
  }

  // Access Token : un JWT signé, utilisé pour les ressources privées.
  const token = await createAccessToken(email)

  // Refresh Token : un secret aléatoire (ce n'est pas un JWT).
  // Supprimer l'ancienne session de ce navigateur, si elle existe.
  refreshTokens.delete(req.cookies.refresh_token)
  const refreshToken = randomBytes(32).toString('hex')

  // Mémoriser l'identité et la date d'expiration côté serveur.
  refreshTokens.set(refreshToken, {
    email,
    expiresAt: Date.now() + REFRESH_MS
  })

  // La route HTTP, et non createAccessToken, envoie les cookies.
  res.cookie('token', token, { ...cookieOptions, maxAge: ACCESS_SECONDS * 1000 })
  res.cookie('refresh_token', refreshToken, { ...cookieOptions, maxAge: REFRESH_MS })

  res.json({ message: 'Connexion réussie' })
})

// 3. Middleware JWT : exactement le même principe que précédemment.
async function requireAuth(req, res, next) {
  try {
    const token = req.cookies.token
    const { payload } = await jwtVerify(token, secret, {
      algorithms: ['HS256'],
      requiredClaims: ['sub', 'exp']
    })
    req.user = payload.sub
    next()
  } catch {
    res.status(401).json({ message: 'Connexion nécessaire' })
  }
}

// 4. NOUVEAU : renouveler le JWT à l'aide du Refresh Token.
// Pas de requireAuth ici : l'ancien JWT peut justement être expiré.
app.post('/api/refresh', async (req, res) => {
  const refreshToken = req.cookies.refresh_token
  const session = refreshTokens.get(refreshToken)

  if (!session || session.expiresAt <= Date.now()) {
    refreshTokens.delete(refreshToken)
    return res.status(401).json({ message: 'Veuillez vous reconnecter' })
  }

  // Nouveau JWT, à partir de l'identité retrouvée côté serveur.
  const token = await createAccessToken(session.email)

  // Seul le cookie Access Token est renouvelé.
  // Le Refresh Token conserve sa durée de vie initiale de 7 jours.
  res.cookie('token', token, { ...cookieOptions, maxAge: ACCESS_SECONDS * 1000 })

  res.json({ message: 'JWT renouvelé' })
})

// 5. Données publiques : pas de middleware.
app.get('/api/public', (req, res) => {
  res.json({ message: 'Bonjour à tous' })
})

// 6. Vérification de la connexion pour la garde TanStack Router.
app.get('/api/me', requireAuth, (req, res) => {
  res.json({ email: req.user })
})

// 7. Données privées : le JWT est vérifié à chaque appel.
app.get('/api/private', requireAuth, (req, res) => {
  res.json({ message: 'Bonjour ' + req.user + ', vous êtes connecté' })
})

// 8. Déconnexion : supprimer le Refresh Token de la mémoire
// et demander au navigateur d'effacer les deux cookies.
app.post('/api/logout', (req, res) => {
  refreshTokens.delete(req.cookies.refresh_token)
  res.clearCookie('token', cookieOptions)
  res.clearCookie('refresh_token', cookieOptions)
  res.json({ message: 'Déconnexion réussie' })
})

// Dans Docker, 0.0.0.0 permet à Nginx (autre conteneur) d'appeler Express.
// Sans publication du port 3001, l'API reste sur le réseau Docker.
const host = process.env.API_HOST || '127.0.0.1'
app.listen(3001, host, () => {
  console.log('API : http://' + host + ':3001')
})
