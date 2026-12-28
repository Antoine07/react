import { lstatSync, readFileSync, readdirSync, mkdirSync, writeFileSync } from 'node:fs'
import { zipSync } from 'fflate'

const files = [
  '.dockerignore',
  '.env.example',
  '.gitattributes',
  '.gitignore',
  '.prettierrc',
  'Dockerfile',
  'compose.yaml',
  'package.json',
  'package-lock.json',
  'README.md',
  'eslint.config.js',
  'vite.config.js',
  'index.html',
  'api',
  'ateliers',
  'dashboard',
  'exercices',
  'public',
  'scripts',
  'src',
  'tests',
]
const ignored = new Set(['dist', 'node_modules', 'coverage', 'exports'])
const entries = Object.create(null)
function collect(path) {
  const stat = lstatSync(path)
  if (stat.isDirectory()) {
    for (const name of readdirSync(path).sort()) {
      if (name.startsWith('.') || ignored.has(name)) continue
      if (/^(corrections?|solutions?)(\.|$)/i.test(name)) continue
      if (name.includes('.') && !/\.(js|jsx|mjs|css|html|json|md|sh|svg|png)$/i.test(name)) continue
      collect(path + '/' + name)
    }
  } else if (stat.isFile()) {
    entries['sandbox-react/' + path] = readFileSync(path)
  }
}
mkdirSync('exports', { recursive: true })
files.forEach(collect)
const target = 'exports/sandbox-react-etudiant.zip'
writeFileSync(target, zipSync(entries, { level: 7 }))
console.log(target, Object.keys(entries).length, 'fichiers')
