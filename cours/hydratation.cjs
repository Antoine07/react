// Le même composant produit le HTML pendant la génération puis s’exécute dans le navigateur.
const React = require('./ateliers/node_modules/react')
const { renderToString } = require('./ateliers/node_modules/react-dom/server')

function Counter() {
  const [count, setCount] = React.useState(0)
  return React.createElement('div', { className: 'counter' },
    React.createElement('output', { 'aria-label': 'Score' }, count),
    React.createElement('button', { type: 'button', onClick: () => setCount(count + 1) }, '+1')
  )
}

module.exports = function hydrationPage() {
  const markup = renderToString(React.createElement(Counter))
  return `<!doctype html>
<html lang="fr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Le compteur avant et après hydratation</title>
<style>
  body { margin: 0; min-height: 100vh; display: grid; place-content: center; gap: 12px;
    font: 1rem system-ui; text-align: center; color: #203b36; background: #f7f8f2 }
  p { margin: 0; font-size: .9rem }
  .counter, .controls { display: flex; align-items: center; justify-content: center; gap: 12px }
  output { min-width: 2ch; font-size: 2rem; font-weight: 700 }
  button { font: inherit; font-weight: 600; cursor: pointer; border: 1px solid #275c47;
    background: #275c47; color: white; border-radius: 10px; padding: 9px 16px }
  .controls button { font-size: .88rem; background: #e2f299; color: #203b36 }
  button:focus-visible { outline: 3px solid #17559b; outline-offset: 3px }
</style>
</head>
<body>
<p role="status" id="status">HTML seul · le compteur est visible</p>
<div id="root">${markup}</div>
<div class="controls">
  <button type="button" id="start">Activer React</button>
  <button type="button" id="reset" hidden>Recommencer</button>
</div>
<script src="lib/react19.js"></script>
<script>
${Counter.toString()}

const start = document.getElementById('start')
const reset = document.getElementById('reset')
start.onclick = () => {
  ReactDOM.hydrateRoot(document.getElementById('root'), React.createElement(Counter))
  document.getElementById('status').textContent = 'React actif · le compteur réagit au clic'
  start.hidden = true
  reset.hidden = false
  document.querySelector('#root button').focus()
}
reset.onclick = () => location.reload()
</script>
</body>
</html>`
}
