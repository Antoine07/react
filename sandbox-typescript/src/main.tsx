import { useState, useEffect } from 'react'
import { createRoot } from 'react-dom/client'
import items from '../activities.json'
import './workspace.css'

function Workspace() {
  const [id, setId] = useState(location.hash.slice(1))
  const [version, setVersion] = useState(0)
  useEffect(() => {
    const select = () => setId(location.hash.slice(1))
    window.addEventListener('hashchange', select)
    return () => window.removeEventListener('hashchange', select)
  }, [])
  const item = items.find(row => row.id === id) ?? items[0]
  const url = item.id === '10' ? '/exercices/10/' : '/preview.html?id=' + item.id
  const next = items[items.indexOf(item) + 1]
  return <main className="workspace">
    <aside><div className="brand"><b>ts.</b>Le labo TypeScript</div>
      <nav aria-label="Exercices">{items.map(row => <div key={row.id}>
        {['01','11'].includes(row.id) && <h2>{row.id === '01' ? 'Parcours' : 'Approfondissements'}</h2>}
        <a href={'#' + row.id} aria-current={row === item ? 'page' : undefined}>
          <span>{row.id}</span>{row.title}
        </a>
      </div>)}</nav>
    </aside>
    <section>
      <small>Exercice {item.id} · {Number(item.id) > 10 ? 'Facultatif' : 'TypeScript'}</small>
      <h1>{item.title}</h1>
      <p>{item.task}</p>
      <p><strong>Essai</strong> — {item.test}</p>
      <code>exercices/{item.id}/{item.file}</code>
      <div className="actions"><strong>Résultat</strong>
        <button onClick={() => setVersion(v => v + 1)}>Recharger</button>
        <a href={url} target="_blank" rel="noreferrer">Ouvrir ↗</a>
      </div>
      <iframe title="Résultat de l’exercice" key={item.id + '-' + version} src={url} />
      {next && <a href={'#'+next.id}>Exercice {next.id} →</a>}
    </section>
  </main>
}

createRoot(document.getElementById('root')!).render(<Workspace />)
