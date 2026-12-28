// Le cours et Vite lisent le même README, y compris dans l’archive étudiante.
export function readBrief(activity, source) {
  const { id } = activity
  const fail = (message) => {
    throw new Error('Fiche ' + id + ' · ' + message)
  }
  if (!source) fail('README absent')
  const [header, paths, ...body] = source
    .replaceAll('\r\n', '\n')
    .trim()
    .split(/\n{2,}/)
  const match = header.match(/^# (Exercice|Atelier) (\d{2}) · (.+)$/)
  if (!match || match[2] !== id) fail('Titre ou numéro incorrect')
  if (!paths) fail('Fichiers manquants')
  const files = [...paths.matchAll(/`([^`]+)`/g)].map((entry) => entry[1])
  if (!files.length) fail('Chemin manquant')
  const [brief, hints, ...extra] = body.join('\n\n').split(/^## Indices\s*$/m)
  if (!brief.trim() || !hints?.trim() || extra.length || /^## /m.test(hints))
    fail('Sections incorrectes')
  const commandBlock = /\n```bash\n([^\n]+)\n```\s*$/
  const command = brief.match(commandBlock)?.[1] ?? null
  return {
    ...activity,
    kind: match[1],
    title: match[3],
    heading: header.slice(2),
    files,
    command,
    task: brief.replace(commandBlock, '').trim(),
    hints: hints.trim(),
  }
}
