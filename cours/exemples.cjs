const fs = require('node:fs')
const runtime = '<script src="lib/react.js"></script>\n<script src="lib/react-dom.js"></script>'
const extraDemos = {
  9: ['progress', 'Validations et exercices restants'],
  10: ['fields', 'Deux champs de recherche'],
  11: ['filter', 'Filtrer les étudiants et afficher les scores'],
  12: ['registration', 'Inscription simulée avec React 19'],
  13: ['seats', 'Places disponibles dans un atelier'],
  14: ['notes', 'À qui appartient la note après le tri ?'],
  15: ['timer', 'Chronomètre de l’exercice'],
  16: ['catalog', 'Filtrer et trier 20 000 cours'],
  17: ['hook-order', 'Ordre des appels à useState dans Counter'],
  18: ['visibility', 'Afficher ou masquer un code fictif'],
  19: ['profile', 'Modifier un prénom et un âge indépendamment'],
  20: ['groups', 'Ignorer la réponse du groupe précédent'],
  21: ['cart', 'Gérer un panier avec useReducer'],
  22: ['basic-search', 'Filtrer les résultats avec useState']
}
const scripts = [
`let count = 0
const button = document.querySelector('button')
const output = document.querySelector('output')
function renderCounter() {
  output.textContent = count
  button.disabled = count >= 5
}
button.addEventListener('click', () => {
  count += 1
  renderCounter()
})
renderCounter()`,
`const root = ReactDOM.createRoot(document.getElementById('root'))
const h = React.createElement
let count = 0
function increment() {
  count += 1
  renderCounter()
}
function renderCounter() {
  root.render(h('section', null,
    h('output', null, count),
    h('button', { onClick: increment, disabled: count >= 5 }, '+1')
  ))
}
renderCounter()`,
`const root = ReactDOM.createRoot(document.getElementById('root'))
let count = 0
function increment() {
  count += 1
  renderCounter()
}
function renderCounter() {
  root.render(
    <section>
      <output>{count}</output>
      <button onClick={increment} disabled={count >= 5}>+1</button>
    </section>
  )
}
renderCounter()`,
`const root = ReactDOM.createRoot(document.getElementById('root'))
let count = 0
function Counter({ name, value, increment }) {
  return (
    <section>
      <strong>{name}</strong>
      <output>{value}</output>
      <button onClick={increment} disabled={value >= 5}>+1</button>
    </section>
  )
}
function increment() {
  count += 1
  renderCounter()
}
function renderCounter() {
  root.render(<>
    <Counter name="Ada" value={count} increment={increment} />
    <Counter name="Lin" value={count} increment={increment} />
  </>)
}
renderCounter()`,
`function Counter({ name }) {
  const [count, setCount] = React.useState(0)
  return (
    <section>
      <strong>{name}</strong>
      <output>{count}</output>
      <button onClick={() => setCount(previousCount => previousCount + 1)}
              disabled={count >= 5}>+1</button>
    </section>
  )
}
const root = ReactDOM.createRoot(document.getElementById('root'))
root.render(<>
  <Counter name="Ada" />
  <Counter name="Lin" />
</>)`,
fs.readFileSync(__dirname + '/search.jsx', 'utf8').trim(),
fs.readFileSync(__dirname + '/student-panel.jsx', 'utf8').trim(),
fs.readFileSync(__dirname + '/connection.jsx', 'utf8').trim()
]
const styles = `body{font:1rem system-ui;color:#203b36;background:#f7f8f2;display:grid;place-content:center;min-height:94vh;margin:0}section{display:flex;align-items:center;justify-content:center;gap:clamp(8px,4vw,25px);padding:10px}output{font-size:2rem;font-weight:650;min-width:1ch}button{background:#275c47;color:white;border:0;border-radius:12px;padding:12px 20px;font:inherit;cursor:pointer}button:disabled{opacity:.45}#erreur{color:#943623;max-width:80vw;overflow-wrap:anywhere}`
const searchStyles = `main{width:min(92vw,26rem);padding:10px 0}main div{display:flex;gap:.5rem;margin-top:8px}input{min-width:0;flex:1;font:inherit;border:1px solid #718478;border-radius:10px;padding:8px}main button{padding:10px}ul{padding:0;list-style:none;display:flex;flex-wrap:wrap;gap:8px;margin:6px 0;min-height:32px}li{padding:6px 10px;background:#e2f299;border-radius:10px}main p{margin:10px 0 0}main output{font-size:1.15rem}`
const connectionStyles = `main{display:grid;gap:12px;width:min(90vw,22rem)}main p{margin:0;text-align:center}main output{display:inline-block;font-size:1.35rem;font-weight:700;min-width:2ch;padding:4px 8px;border-radius:10px;background:#e2f299}main button+button{background:white;color:#275c47;border:1px solid #718478}#erreur:empty{display:none}`
const guideStyles = searchStyles + `main{display:grid;gap:12px;width:min(90vw,24rem)}main p,main ul{margin:0}main section{justify-content:space-between;padding:0;gap:6px}main section button{min-width:9rem}main label{cursor:pointer;align-self:center}main output{background:#e2f299;padding:3px 8px;border-radius:8px}main input:focus{outline:3px solid #275c47;outline-offset:1px}#erreur:empty{display:none}`
const compareStyles = searchStyles + `main div{align-items:flex-start;gap:12px}main label{display:grid;gap:6px;flex:1;min-width:0;font-size:.92rem}main input{box-sizing:border-box;width:100%}main>button{width:100%}#erreur:empty{display:none}`
const hookStyles = guideStyles + `main[role=alert]{color:#8c311c;line-height:1.35;gap:8px}main button{justify-self:start}`
function demoTitle(i) {
  if (extraDemos[i]) return extraDemos[i][1]
  if (i === 8) return 'Compteur de reconnexions'
  if (i === 7) return 'Conserver ou perdre la saisie de deux champs'
  return i === 6 ? 'Recherche dans la promotion' : 'Compteur · Étape ' + i
}
// L’éditeur isolé bloque les envois natifs. Transmettre uniquement l’événement
// local à React, sans autoriser l’envoi de formulaires depuis le bac à sable.
const previewSubmit = `<script>
document.addEventListener('click', event => {
  const button = event.target.closest('button[type="submit"]')
  if (!button?.form || button.disabled || event.defaultPrevented) return
  event.preventDefault()
  if (button.form.reportValidity()) {
    button.form.dispatchEvent(new SubmitEvent('submit', {
      bubbles: true, cancelable: true, submitter: button
    }))
  }
})
</script>`
function page(i, code, embed=false) {
  const jsx = i >= 3
  const body = i === 1 ? '<section><output>0</output><button>+1</button></section>' : '<div id="root"></div>'
  return `<!doctype html>
<html lang="fr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${demoTitle(i)}</title><style>${styles}${i === 17 ? hookStyles : i === 7 ? compareStyles : extraDemos[i] ? guideStyles : i === 8 ? connectionStyles : i >= 6 ? searchStyles : ''}</style></head>
<body>
${body}
<p id="erreur" role="alert"></p>
<script>window.addEventListener("error",event=>document.getElementById("erreur").textContent=event.message)</script>
${i === 12 ? '<script src="'+(embed?'exemples/':'')+'lib/react19.js"></script>' : i > 1 ? (embed ? '<script src="exemples/lib/react.js"></script><script src="exemples/lib/react-dom.js"></script>' : runtime) : ''}
${i === 12 && embed ? previewSubmit : ''}<script${jsx?' type="text/jsx"':''}>
${code}${i===17 ? '\n' + fs.readFileSync(__dirname + '/hook-preview.jsx', 'utf8') : ''}
</script>
${jsx ? '<script src="'+(embed?'exemples/':'')+'lib/jsx.js"></script>' : ''}
</body></html>`
}
function hookTools(code, esc) {
  const lines = code.split('\n')
  const index = lines.findIndex(line => line.includes('React.useState(0)'))
  if (index < 0) throw new Error('Second appel à useState introuvable')
  const [count] = lines.splice(index, 1)
  lines.splice(2, 0, count)
  const fixed = lines.join('\n').replace(/\n{3,}/g, '\n\n')
  return `<p data-version role="status">Code initial · Repérez les deux appels à useState</p>
<pre><code data-counter-source>${esc(code)}</code></pre>
<template data-correction>${esc(fixed)}</template>`
}
module.exports = function(i, esc){
  const demo = extraDemos[i]
  const code = demo ? fs.readFileSync(__dirname + '/' + demo[0] + '.jsx', 'utf8').trim() : scripts[i-1]
  const names = { 6: 'recherche', 7: 'student-panel', 8: 'reconnexions' }
  const path = 'exemples/' + (demo?.[0] || names[i] || '0'+i) + '.html'
  const controls = i===17 ? `<div class="edit-actions"><button type="button" class="button primary" data-fix>Essayer la correction</button>
<button type="button" class="button" data-original>Revenir au code initial</button></div>` : ''
  fs.writeFileSync('../docs/'+path,page(i,code))
  return `<div data-lab><iframe title="${demoTitle(i)}" src="${path}" class="${i>=4?'double':''}"></iframe>${controls}${i===17?hookTools(code,esc):''}
<details><summary>Modifier le code et tester</summary>
<textarea class="editor" aria-label="Code de la démonstration" rows="${Math.min(17,code.split('\n').length)}" spellcheck="false">${esc(code)}</textarea>
<div class="edit-actions"><button class="button primary" data-run>Exécuter →</button><button class="button" data-reset>Réinitialiser</button></div>
</details><template>${page(i,'/* SOURCE */',true).replace(/<!doctype html>|<\/?(html|head|body)[^>]*>/gi,'')}</template>
<a class="source" href="${path}" target="_blank" rel="noopener">Ouvrir l’exemple seul ↗</a></div>`
}
