import { createRoot } from 'react-dom/client'
import type { ComponentType } from 'react'

const functions = import.meta.glob<{ default: () => unknown }>('../exercices/*/main.ts')
const pages = import.meta.glob<{ default: ComponentType }>('../exercices/*/App.tsx')
const root = createRoot(document.getElementById('root')!)
const id = new URLSearchParams(location.search).get('id') ?? '01'

async function openExercise() {
  if (id === '16') {
    root.render(<><h2>Vérifier une réponse HTTP</h2>{['1', 'abc', '99'].map(key =>
      <p key={key}><a href={'/api/members/' + key}>GET /api/members/{key}</a></p>)}</>)
    return
  }
  const folder = '../exercices/' + id
  const load = pages[folder + '/App.tsx']
  if (load) {
    const { default: App } = await load()
    root.render(<App />)
  } else {
    const { default: run } = await functions[folder + '/main.ts']()
    const result = await run()
    root.render(<pre>{JSON.stringify(result, null, 2) ?? 'Aucune valeur retournée'}</pre>)
  }
}

openExercise().catch(error => root.render(<p role="alert">{String(error)}</p>))
