import * as ReactDOM from 'react-dom/client'
import React from 'react'
function SearchField({ label }) {
  const inputId = React.useId()
  const inputRef = React.useRef(null)
  const [query, setQuery] = React.useState('')

  function clearSearch() {
    setQuery('')
    // TODO Replacer le curseur dans le champ de ce groupe.
  }

  return <article>
    <label htmlFor={inputId}>{label}</label>
    <div>
      <input id={inputId} ref={inputRef} value={query}
        onChange={event => setQuery(event.target.value)} />
      <button onClick={clearSearch}>Effacer</button>
    </div>
  </article>
}

ReactDOM.createRoot(document.getElementById('root')).render(
  <main>
    <SearchField label="Groupe A" />
    <SearchField label="Groupe B" />
  </main>
)
