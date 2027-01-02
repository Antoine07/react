// @vitest-environment node
import { existsSync, readFileSync } from 'node:fs'
import { expect, test } from 'vitest'
import catalog from '../src/activities.json'
import { readBrief } from '../src/briefs.js'

const activities = catalog.map((item) =>
  readBrief(item, readFileSync('exercices/' + item.id + '/README.md', 'utf8')),
)

test('les 47 activités des cinq jours précèdent les neuf exercices facultatifs', () => {
  expect([...new Set(activities.map((item) => item.day))]).toEqual([1, 2, 3, 4, 5, null])
  expect(activities.filter((item) => item.day === null).map((item) => item.id)).toEqual([
    '35',
    '36',
    '37',
    '38',
    '38A',
    '38B',
    '39',
    '40',
    '41',
  ])
  expect(activities.map((item) => item.id)).toEqual(
    Array.from({ length: 41 }, (_, index) => String(index + 1).padStart(2, '0'))
      .toSpliced(38, 0, '38A', '38B')
      .toSpliced(33, 0, '33A')
      .toSpliced(31, 0, '31A')
      .toSpliced(27, 0, '27A')
      .toSpliced(26, 0, '26A')
      .toSpliced(25, 0, '25A')
      .toSpliced(21, 0, '21A', '21B', '21C', '21D', '21E')
      .toSpliced(17, 0, '17A')
      .toSpliced(9, 0, '09A')
      .toSpliced(8, 0, '08A'),
  )
})

test('les deux recherches avec des Hooks personnalisés sont facultatives au jour 4', () => {
  for (const id of ['26', '26A']) {
    expect(activities.find(item => item.id === id)).toMatchObject({ day: 4, optional: true })
  }
})

test('les parcours de navigation du jour 3 utilisent TanStack Router', () => {
  for (const id of ['19', '20', '21A', '21C', '21D', '23', '24']) {
    const source = ['App.jsx', 'main.jsx']
      .map(name => 'exercices/' + id + '/' + name)
      .filter(path => existsSync(path))
      .map(path => readFileSync(path, 'utf8'))
      .join('\n')
    expect(source).toContain('@tanstack/react-router')
    expect(source).not.toMatch(/from ['"]react-router(?:-dom)?['"]/)
    expect(source).toContain('RouterProvider')
  }
})

test.each(activities)('la fiche $id se suffit à elle-même', ({ id, task, files, url, command }) => {
  expect(task.trim().length).toBeGreaterThan(70)
  expect(task).not.toMatch(/\*\*(?:Objectif|Départ|Vérification|À rendre|À préparer)\*\*|^1\. /m)
  if (!['12', '22'].includes(id))
    expect(task).toMatch(/\*\*(Essai[s]?|Résultat attendu|Critère de réussite)\*\*/)
  expect(task).not.toMatch(/^## /m)
  expect(task).not.toMatch(
    /\b(?:exercice|jalon|fiche|jour) \d+|fiche précédente|chapitre précédent|\.html#|\]\(#\d+/i,
  )
  for (const file of files) {
    expect(existsSync(file), file).toBe(true)
    expect(file).toMatch(new RegExp('^(public/)?exercices/' + id + '/'))
  }
  expect(Boolean(url || command || files.some((file) => file.endsWith('/reponses.md')))).toBe(true)
  if (url) expect(url.startsWith('/exercices/' + id + '/')).toBe(true)
  if (url) expect(existsSync(`exercices/${id}/index.html`), url).toBe(true)
  if (command) expect(command).toMatch(/^docker compose exec sandbox (npm|node) /)
})

test('la fiche accepte les fins de ligne Windows et refuse les indices', () => {
  const item = catalog.find((activity) => activity.id === '17')
  const source = readFileSync('exercices/17/README.md', 'utf8').replace(/\r?\n/g, '\r\n')
  const brief = readBrief(item, source)
  expect(brief.files).toHaveLength(2)
  expect(brief.command).toContain('node exercices/17/check.js')
  expect(brief.task).not.toContain('```bash')
  expect(() => readBrief(item, source + '\n## Indices\nRéponse')).toThrow()
})

test('la sandbox ne contient que les supports de travail', () => {
  for (const item of catalog) expect(item).not.toHaveProperty('demo')
  for (const name of [
    'correction',
    'corrections',
    'ateliers',
    'dashboard',
    'exercices/12/main.jsx',
    'exports/sandbox-react-formateur.zip',
  ]) {
    expect(existsSync(name), name).toBe(false)
  }
  expect(readFileSync('src/main.jsx', 'utf8')).not.toMatch(
    /corrections?\/|Ouvrir le corrigé|Afficher la solution|item\.demo|item\.hints|\/ateliers\/|\/dashboard\//i,
  )
})
