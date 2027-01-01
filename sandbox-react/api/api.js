// API pédagogique pour le serveur local Vite. Données fictives en mémoire.
import { books } from '../src/books.js'
import { randomBytes } from 'node:crypto'
import { SignJWT, jwtVerify } from 'jose'

const secret = randomBytes(32)
const issuer = 'coda-local'
const audience = 'suivi'
const groups = new Map()
const initial = [
  { id: 'ada', name: 'Ada', completed: 2 },
  { id: 'lin', name: 'Lin', completed: 0 }
]

export async function api(req, res, next) {
  const path = req.url.split('?')[0]
  if (!path.startsWith('/api/')) return next()
  const send = (status, data) => {
    res.writeHead(status, { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' })
    res.end(JSON.stringify(data))
  }
  try {
    if (path === '/api/cities' && req.method === 'GET') {
      const params = new URL(req.url, 'http://localhost').searchParams
      const query = (params.get('q') ?? '').trim().toLowerCase()
      const cities = ['Lille', 'Lorient', 'Lyon', 'Lys-lez-Lannoy', 'Nantes', 'Nice', 'Paris']
      const matches = cities.filter(city => city.toLowerCase().startsWith(query))

      // Les recherches courtes arrivent en dernier pour reproduire une réponse obsolète.
      const delay = [0, 1800, 1200, 600][query.length] ?? 100
      await new Promise(resolve => setTimeout(resolve, delay))
      if (res.destroyed) return
      return send(200, query ? matches : [])
    }
    if (path === '/api/books' && req.method === 'GET') {
      const genre = new URL(req.url, 'http://localhost').searchParams.get('genre')
      return send(200, genre ? books.filter(book => book.genre === genre) : books)
    }
    if (path === '/api/login' && req.method === 'POST') {
      let body = ''
      for await (const chunk of req) {
        body += chunk
        if (body.length > 1024) return send(413, {})
      }
      const { username, code } = JSON.parse(body)
      if (!['prof', 'visiteur'].includes(username) || code !== 'atelier')
        return send(401, { message: 'Identifiants incorrects' })
      const token = await new SignJWT({ role: username })
        .setProtectedHeader({ alg: 'HS256' })
        .setSubject(username).setIssuer(issuer).setAudience(audience)
        .setIssuedAt().setExpirationTime('5m').sign(secret)
      return send(200, { token })
    }
    const token = req.headers.authorization?.match(/^Bearer (\S+)$/)?.[1]
    if (!token) return send(401, {})
    let session
    try {
      const { payload } = await jwtVerify(token, secret, {
        algorithms: ['HS256'], issuer, audience, requiredClaims: ['exp', 'sub']
      })
      session = payload
    } catch {
      return send(401, {})
    }
    if (path === '/api/session' && req.method === 'GET')
      return send(200, { username: session.sub, role: session.role })
    if (session.role !== 'prof') return send(403, {})
    if (!groups.has(session.sub)) groups.set(session.sub, structuredClone(initial))
    const students = groups.get(session.sub)
    if (path === '/api/eleves' && req.method === 'GET') return send(200, students)
    const route = path.match(/^\/api\/eleves\/([^/]+)\/validation$/)
    if (route && req.method === 'POST') {
      const student = students.find(student => student.id === route[1])
      if (!student) return send(404, {})
      student.completed = Math.min(student.completed + 1, 5)
      return send(200, student)
    }
    return send(404, {})
  } catch {
    return send(400, { message: 'Requête invalide' })
  }
}
