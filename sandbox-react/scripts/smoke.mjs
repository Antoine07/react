import { readFileSync } from 'node:fs'
import assert from 'node:assert/strict'

const root = new URL(process.env.SANDBOX_URL || 'http://127.0.0.1:5173/')
const activities = JSON.parse(readFileSync('src/activities.json', 'utf8'))
const urls = new Set([
  '/',
  '/exercices/19/articles/inconnu',
  '/exercices/20/eleves/lin',
  '/exercices/37/books/dune',
  '/exercices/38/books?genre=roman',
  '/exercices/39/dashboard/profil',
  '/exercices/40/dashboard/students',
  '/exercices/41/dashboard/students/lin',
  ...activities.map((item) => item.url).filter(Boolean),
])
for (const path of [
  '/ateliers/',
  '/ateliers/?demo=choice',
  '/ateliers/?demo=booking',
  '/ateliers/StudentChoice.jsx?raw',
  '/dashboard/',
  '/dashboard/connexion',
  '/dashboard/src/App.jsx?raw',
  '/exercices/12/main.jsx',
  '/dist/dashboard/',
  '/corrections/01.md?raw',
  '/correction/04.md',
  '/corrections/Solution.jsx',
  '/corrections/dashboard/',
  '/corrections/inscription/',
  '/corrections/35/',
  '/corrections/36/',
  '/correction/sandbox-react/41/App.jsx',
  '/exercices/39/dashboard/src/App.jsx?raw',
  '/exercices/41/correction/App.jsx',
  '/exports/sandbox-react-formateur.zip',
]) {
  const response = await fetch(new URL(path, root), { headers: { accept: 'text/html' } })
  assert([403, 404].includes(response.status), path)
}

for (const path of urls) {
  const page = new URL(path, root)
  const response = await fetch(page, { headers: { accept: 'text/html' } })
  assert.equal(response.status, 200, path)
  const html = await response.text()
  const scripts = [...html.matchAll(/<script[^>]+src="([^"]+)"/g)]
    .map((match) => match[1])
    .filter((name) => !name.startsWith('/@'))
  assert.ok(scripts.length, 'Aucun script pour ' + path)
  for (const script of scripts) {
    const url = new URL(script, page)
    const result = await fetch(url)
    assert.equal(result.status, 200, url.pathname)
    assert.match(result.headers.get('content-type'), /javascript/, url.pathname)
  }
}
// En développement, le catalogue local du 37 doit rester accessible sans jeton.
const source = await fetch(new URL('/exercices/37/App.jsx', root))
if (source.headers.get('content-type')?.includes('javascript')) {
  const match = (await source.text()).match(/from ["']([^"']+books\.js(?:\?[^"']*)?)["']/)
  assert.ok(match, 'Import du catalogue local absent')
  const module = await fetch(new URL(match[1], source.url))
  assert.equal(module.status, 200, 'Le catalogue local du 37 doit être public')
  assert.match(module.headers.get('content-type'), /javascript/)
}
const articles = await fetch(new URL('/exercices/19/posts.json', root))
assert.equal(articles.status, 200, 'Fichier du blog inaccessible')
assert.match(articles.headers.get('content-type'), /application\/json/)
const posts = await articles.json()
assert.ok(
  posts.some((post) => post.id === 'port' && post.title && post.body),
  'Article absent',
)

for (const [suffix, count] of [
  ['', 5],
  ['?genre=roman', 2],
  ['?genre=technique', 3],
]) {
  const response = await fetch(new URL('/api/books' + suffix, root))
  assert.equal(response.status, 200)
  assert.equal((await response.json()).length, count)
}
assert.equal((await fetch(new URL('/api/session', root))).status, 401)
const list = (token) =>
  fetch(new URL('/api/eleves', root), {
    headers: token ? { Authorization: 'Bearer ' + token } : {},
  })
assert.equal((await list()).status, 401)
for (const [username, status] of [
  ['prof', 200],
  ['visiteur', 403],
]) {
  const response = await fetch(new URL('/api/login', root), {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ username, code: 'atelier' }),
  })
  assert.equal(response.status, 200)
  const { token } = await response.json()
  const session = await fetch(new URL('/api/session', root), {
    headers: { Authorization: 'Bearer ' + token },
  })
  assert.equal(session.status, 200)
  assert.deepEqual(await session.json(), { username, role: username })
  assert.equal((await list(token)).status, status)
}
console.log(
  urls.size +
    ' pages accessibles. Article du blog chargé. API vérifiée pour les trois niveaux d’accès.',
)
