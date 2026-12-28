import { useState, useEffect } from 'react'
import { createRoot } from 'react-dom/client'
import MarkdownIt from 'markdown-it'
import catalog from './activities.json'
import { readBrief } from './briefs.js'
import './style.css'

const days = [
  'Fondamentaux',
  'Hooks et formulaires',
  'Routes et accès',
  'Architecture',
  'Tests et qualité',
  'Approfondissements',
]
const tasks = import.meta.glob('/exercices/*/README.md', {
  eager: true,
  query: '?raw',
  import: 'default',
})
const activities = catalog.map((item) =>
  readBrief(item, tasks['/exercices/' + item.id + '/README.md']),
)

const markdown = new MarkdownIt({ html: false })
const progressKey = 'coda.sandbox.progress.v1'
const findActivity = () =>
  activities.find((item) => '#' + item.id === location.hash) ?? activities[0]
const icons = {
  open: 'M6 4H4v16h16v-6 M10 14 20 4 M11 4h9v9',
  refresh: 'M20 10a8 8 0 1 0-1 7 M20 4v6h-6',
  tick: 'm4 12 5 5L20 6',
  copy: 'M8 8h12v13H8z M15 4V3H4v12h1',
  arrow: 'M4 12h16 M14 6l6 6-6 6',
  code: 'm8 6-6 6 6 6 M16 6l6 6-6 6 M14 3l-4 18',
  play: 'M6 4v16l13-8z',
  search: 'M18 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0 M16 15l5 6',
}

function Icon({ name }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="17"
      height="17"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.9"
      aria-hidden="true"
    >
      <path d={icons[name]} />
    </svg>
  )
}

function Logo() {
  return (
    <svg width="42" height="42" viewBox="-25 -25 50 50" aria-hidden="true">
      <rect x="-25" y="-25" width="50" height="50" rx="14" fill="#204b43" />
      {[0, 60, 120].map((angle) => (
        <ellipse
          key={angle}
          rx="19"
          ry="7"
          strokeWidth="1.75"
          fill="none"
          stroke="#d7f09c"
          transform={'rotate(' + angle + ')'}
        />
      ))}
      <circle r="3.1" fill="#d7f09c" />
    </svg>
  )
}

function Copy({ value, label }) {
  const [message, setMessage] = useState('')
  async function copy() {
    try {
      await navigator.clipboard.writeText(value)
      setMessage('Copié')
    } catch {
      setMessage('Sélectionnez le texte pour le copier')
    }
    setTimeout(() => setMessage(''), 2200)
  }
  return (
    <div className="copy">
      <code>{value}</code>
      <button type="button" onClick={copy} aria-label={label} title={label}>
        <Icon name="copy" />
      </button>
      {message && <small role="status">{message}</small>}
    </div>
  )
}

function Content({ text }) {
  return <div className="prose" dangerouslySetInnerHTML={{ __html: markdown.render(text) }} />
}

function Activity({ item, done, onToggle, next }) {
  const [tab, setTab] = useState('Consigne')
  const [revision, setRevision] = useState(0)
  const content = { Consigne: item.task, Indices: item.hints }

  const tall = ['13', '14', '18', '19', '20', '22', '23', '24', '30', '34', '35', '36'].includes(
    item.id,
  )
  return (
    <article className="workspace" id="activity">
      <div className="heading">
        <div className="meta">
          <span>
            {item.kind} {item.id}
          </span>
          <b> / </b>
          {item.topic} · {item.level}
          {item.optional && ' · Facultatif'}
        </div>
        <h1>{item.title}</h1>
        {item.files.map((file) => (
          <div className="file" key={file}>
            <Icon name="code" /> <span>Fichier</span>
            <Copy value={file} label="Copier le chemin" />
          </div>
        ))}
      </div>
      {item.demo && (
        <p className="demo-link">
          <a href={item.demo} target="_blank" rel="noopener">
            Essayer l’exemple guidé <Icon name="open" />
          </a>
          <span> L’aperçu ci-dessous est à corriger.</span>
        </p>
      )}
      {item.url && (
        <section className="preview">
          <div className="tools">
            <span>
              <Icon name="play" /> Aperçu
            </span>
            <button
              onClick={() => setRevision(revision + 1)}
              title="Recharger l’aperçu"
              aria-label="Recharger l’aperçu"
            >
              <Icon name="refresh" />
            </button>
            <a href={item.url} target="_blank" rel="noopener">
              Ouvrir seul <Icon name="open" />
            </a>
          </div>
          <iframe
            key={revision}
            title={'Aperçu de ' + item.title}
            src={item.url}
            height={tall ? 420 : item.day === 1 && Number(item.id) < 4 ? 148 : 275}
          />
        </section>
      )}
      {item.command && (
        <div className="terminal">
          <strong>Terminal · depuis sandbox-react</strong>
          <Copy value={item.command} label="Copier la commande" />
        </div>
      )}
      <div className="tabs" role="group" aria-label="Contenu de l’exercice">
        {Object.keys(content).map((name) => (
          <button key={name} onClick={() => setTab(name)} aria-pressed={tab === name}>
            {name}
          </button>
        ))}
      </div>
      <Content text={content[tab]} />
      <footer>
        <button className="finish" aria-pressed={done} onClick={onToggle}>
          <Icon name="tick" />
          {done ? 'Terminé' : 'Marquer comme terminé'}
        </button>
        {next && (
          <a href={'#' + next.id}>
            {item.id === '34' ? 'Approfondissements facultatifs' : 'Suivant'} <Icon name="arrow" />
          </a>
        )}
      </footer>
    </article>
  )
}

function loadProgress() {
  try {
    const saved = JSON.parse(localStorage.getItem(progressKey))
    return new Set(activities.filter((item) => saved?.includes(item.id)).map((item) => item.id))
  } catch {
    return new Set()
  }
}

function App() {
  const [current, setCurrent] = useState(findActivity)
  const [completed, setCompleted] = useState(loadProgress)
  const [query, setQuery] = useState('')
  const [persistent, setPersistent] = useState(true)
  const day = current.day
  const track = activities.filter((item) => (item.day === null) === (day === null))
  const finished = track.filter((item) => completed.has(item.id)).length
  useEffect(() => {
    function navigate() {
      setQuery('')
      setCurrent(findActivity())
      window.scrollTo(0, 0)
    }
    window.addEventListener('hashchange', navigate)
    return () => window.removeEventListener('hashchange', navigate)
  }, [])
  useEffect(() => {
    document
      .querySelector('.days [aria-current]')
      ?.scrollIntoView?.({ block: 'nearest', inline: 'nearest' })
    document.title = current.id + ' · ' + current.title + ' · Sandbox React'
  }, [current])
  function toggle() {
    const next = new Set(completed)
    if (next.has(current.id)) next.delete(current.id)
    else next.add(current.id)
    setCompleted(next)
    try {
      localStorage.setItem(progressKey, JSON.stringify([...next]))
      setPersistent(true)
    } catch {
      setPersistent(false)
    }
  }
  const term = query.trim().toLowerCase()
  const matches = activities.filter((item) =>
    term
      ? [item.id, item.topic, item.level, item.title, ...item.files]
          .join(' ')
          .toLowerCase()
          .includes(term)
      : item.day === day,
  )
  const selected = activities.filter((item) => item.day === day)
  const next = activities[activities.indexOf(current) + 1]
  function clearSearch() {
    setQuery('')
  }
  return (
    <>
      <header>
        <div className="wrap mast">
          <a className="brand" href="#01" onClick={clearSearch}>
            <Logo />
            Sandbox React
          </a>
          <nav className="extras" aria-label="Projets">
            <a target="_blank" rel="noopener" href="/ateliers/">
              Ateliers <Icon name="open" />
            </a>
            <a target="_blank" rel="noopener" href="/dashboard/">
              Dashboard <Icon name="open" />
            </a>
          </nav>
          <div className="progress">
            <span>
              {day === null ? 'Facultatif' : 'Parcours'}{' '}
              <strong>
                {finished} / {track.length}
              </strong>
            </span>
            <progress aria-label="Exercices terminés" max={track.length} value={finished} />
          </div>
        </div>
      </header>
      <main className="wrap">
        {!persistent && (
          <p role="status">Le navigateur conserve la progression uniquement pour cette session.</p>
        )}
        <nav className="days" aria-label="Parcours">
          {days.map((title, i) => {
            const section = i === days.length - 1 ? null : i + 1
            const list = activities.filter((item) => item.day === section)
            const target = list.find((item) => !completed.has(item.id)) || list[0]
            return (
              <a
                key={title}
                href={'#' + target.id}
                onClick={clearSearch}
                aria-current={day === section ? 'step' : undefined}
              >
                <small>
                  {section === null ? 'Facultatif' : 'Jour 0' + section}
                  {list.every((item) => completed.has(item.id)) ? ' ✓' : ''}
                </small>
                {title}
              </a>
            )
          })}
        </nav>
        <div className="columns">
          <aside>
            <div className="section-title">
              <h2>{term ? 'Résultats' : 'Exercices'}</h2>
              <span>
                {term
                  ? matches.length
                  : selected.filter((item) => completed.has(item.id)).length +
                    ' / ' +
                    selected.length}
              </span>
            </div>
            <label className="search">
              <Icon name="search" />
              <input
                aria-label="Rechercher dans tout le parcours"
                type="search"
                placeholder="Rechercher un exercice"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
              />
            </label>
            <nav className="list" aria-label="Liste des exercices">
              {matches.map((item) => (
                <a
                  key={item.id}
                  href={'#' + item.id}
                  aria-current={item.id === current.id ? 'page' : undefined}
                  onClick={clearSearch}
                >
                  <span className="number">{item.id}</span>
                  <span>
                    {item.title}
                    {item.optional && item.day !== null && ' (facultatif)'}
                  </span>
                  {completed.has(item.id) ? (
                    <span aria-label="Terminé">
                      <Icon name="tick" />
                    </span>
                  ) : (
                    <i />
                  )}
                </a>
              ))}
              {!matches.length && (
                <p>
                  Aucun exercice trouvé. <button onClick={clearSearch}>Effacer</button>
                </p>
              )}
            </nav>
            <details className="help">
              <summary>Comment travailler ?</summary>
              <p>
                Ouvrez le dossier <code>sandbox-react</code> dans VS Code. Modifiez le fichier
                indiqué et enregistrez. Vite actualise l’aperçu. Pour lire le titre ou la console,
                ouvrez la démo seule.
              </p>
              <p>
                Les commandes se lancent dans un deuxième terminal à la racine du dossier. Les
                essais utilisent des données fictives. Votre progression est enregistrée dans ce
                navigateur.
              </p>
            </details>
          </aside>
          <Activity
            key={current.id}
            item={current}
            done={completed.has(current.id)}
            onToggle={toggle}
            next={next}
          />
        </div>
      </main>
    </>
  )
}
createRoot(document.getElementById('root')).render(<App />)
