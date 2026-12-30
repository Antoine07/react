// Framework permettant de créer une API HTTP.
import express from 'express'

// Middleware permettant de lire les cookies des requêtes.
import cookieParser from 'cookie-parser'

// Fonction Node.js permettant de générer des octets aléatoires.
import { randomBytes } from 'node:crypto'

// Bibliothèque permettant de créer et de vérifier des JWT.
import { SignJWT, jwtVerify } from 'jose'

// Création du serveur Express.
const app = express()

// Transforme le JSON reçu en objet JavaScript (req.body).
app.use(express.json())

// Rend les cookies accessibles dans req.cookies.
app.use(cookieParser())

// Génère une clé secrète aléatoire de 32 octets.
// Elle sert à signer et à vérifier les JWT.
// Elle ne doit jamais être communiquée au client.
const secret = randomBytes(32)

// Identifiants fictifs pour éviter d'utiliser une base de données.
const emailDemo = 'demo@example.com'
const passwordDemo = 'Demo123456!'

// Configuration du cookie contenant le JWT.
const cookieOptions = {
  httpOnly: true,     // Interdit sa lecture directe par JavaScript.
  sameSite: 'strict', // Limite son envoi aux requêtes same-site.
  path: '/'           // Cookie applicable à tous les chemins.
}


// --------------------------------------------------
// 1. CONTRÔLE DE L'ORIGINE DES REQUÊTES POST
// --------------------------------------------------

// Ce middleware s'exécute pour les routes commençant par /api.
app.use('/api', (req, res, next) => {

  // Si la requête est un POST et ne provient pas
  // de notre application React, on la refuse.
  if (
    req.method === 'POST' &&
    req.get('Origin') !== 'http://localhost:5174'
  ) {
    return res.status(403).json({
      message: 'Origine refusée'
    })
  }

  // Poursuivre le traitement de la requête.
  next()
})


// --------------------------------------------------
// 2. AUTHENTIFICATION DE L'UTILISATEUR
// --------------------------------------------------

app.post('/api/login', async (req, res) => {

  // Récupère les identifiants envoyés par React.
  const { email, password } = req.body || {}

  // Vérifie les identifiants.
  // Normalement, cette vérification utilise une base de données.
  if (email !== emailDemo || password !== passwordDemo) {
    return res.status(401).json({
      message: 'Identifiants incorrects'
    })
  }

  // Les identifiants sont corrects : création du JWT.
  const token = await new SignJWT({})

    // Algorithme utilisé pour signer le JWT.
    .setProtectedHeader({ alg: 'HS256' })

    // Enregistre l'identité de l'utilisateur dans le payload.
    // La propriété correspondante s'appelle "sub".
    .setSubject(email)

    // Le JWT expirera dans 15 minutes.
    .setExpirationTime('15m')

    // Signe le JWT avec la clé secrète du serveur.
    .sign(secret)

  // Envoie le JWT au navigateur dans un cookie.
  // maxAge correspond à 15 minutes en millisecondes.
  res.cookie('token', token, {
    ...cookieOptions,
    maxAge: 15 * 60 * 1000
  })

  // React reçoit uniquement le message de confirmation.
  res.json({ message: 'Connexion réussie' })
})


// --------------------------------------------------
// 3. MIDDLEWARE D'AUTHENTIFICATION
// --------------------------------------------------

// Fonction réutilisable pour protéger les routes privées.
async function requireAuth(req, res, next) {
  try {

    // Récupère le JWT envoyé automatiquement par le navigateur.
    const token = req.cookies.token

    // Vérifie la signature et la date d'expiration.
    // Exige la présence des propriétés sub et exp.
    const { payload } = await jwtVerify(token, secret, {
      algorithms: ['HS256'],
      requiredClaims: ['sub', 'exp']
    })

    // Le JWT est valide.
    // On ajoute l'identité de l'utilisateur à l'objet req.
    req.user = payload.sub

    // Transmet la requête au traitement suivant.
    next()

  } catch {

    // JWT absent, invalide ou expiré.
    // La route privée ne sera pas exécutée.
    res.status(401).json({
      message: 'Connexion nécessaire'
    })
  }
}


// --------------------------------------------------
// 4. RESSOURCE PUBLIQUE
// --------------------------------------------------

// Aucun middleware d'authentification.
// Tout le monde peut accéder à cette ressource.
app.get('/api/public', (req, res) => {
  res.json({ message: 'Bonjour à tous' })
})


// --------------------------------------------------
// 5. RESSOURCE PRIVÉE
// --------------------------------------------------

// Express exécute requireAuth AVANT la fonction (req, res).
app.get('/api/private', requireAuth, (req, res) => {

  // Empêche la mise en cache de la réponse privée.
  res.set('Cache-Control', 'no-store')

  // req.user a été renseigné par requireAuth.
  res.json({
    message: 'Bonjour ' + req.user + ', vous êtes connecté'
  })
})


// --------------------------------------------------
// 6. DÉCONNEXION
// --------------------------------------------------

app.post('/api/logout', (req, res) => {

  // Demande au navigateur de supprimer son cookie.
  res.clearCookie('token', cookieOptions)

  res.json({ message: 'Déconnexion réussie' })
})


// --------------------------------------------------
// 7. DÉMARRAGE DU SERVEUR
// --------------------------------------------------

// Le serveur écoute uniquement sur la machine locale,
// sur le port 3001.
app.listen(3001, '127.0.0.1', () => {
  console.log('API : http://localhost:3001')
})