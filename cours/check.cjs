const fs = require('node:fs')
const { JSDOM, VirtualConsole } = require('jsdom')
const { resolve, dirname } = require('node:path')
const { pathToFileURL } = require('node:url')
const assert = require('node:assert/strict')
const docs = resolve(__dirname, '../docs')
const curriculum = resolve(__dirname, '../sandbox-react/src/activities.json')
const { readBrief } = require('../sandbox-react/src/briefs.js')
const activities = JSON.parse(fs.readFileSync(curriculum, 'utf8')).map(row =>
  readBrief(row, fs.readFileSync(resolve(__dirname,'../sandbox-react/exercices',row.id,'README.md'),'utf8')))
const errors = []
const virtualConsole = new VirtualConsole()
virtualConsole.on('jsdomError', e => errors.push(e))
const options = { resources: 'usable', runScripts: 'dangerously', pretendToBeVisual:true, virtualConsole,
  beforeParse(w) {
    w.matchMedia = () => ({ matches:true })
    w.HTMLElement.prototype.scrollIntoView = () => {}
  }
}
async function load(path, source) {
  const dom = new JSDOM(source || fs.readFileSync(path, 'utf8'), { ...options, url:pathToFileURL(path).href })
  await new Promise(ok=>dom.window.addEventListener('load',ok))
  await new Promise(ok=>setTimeout(ok,25))
  return dom.window
}
async function runExample(path, lab, verify, transform = code => code) {
  const editor = lab.querySelector('textarea')
  const original = editor.value
  editor.value = transform(original)
  lab.querySelector('[data-run]').click()
  const preview = await load(path, lab.querySelector('iframe').srcdoc)
  try {
    await verify(preview)
  } finally {
    editor.value = original
    preview.close()
  }
}

const pauseForRender = () => new Promise(resolve => setTimeout(resolve, 35))

const reactVersion = require('./ateliers/package.json').dependencies.react
for (const project of ['./ateliers', './departs/depart', '../sandbox-react']) {
  const { react, 'react-dom': reactDOM } = require(project + '/package.json').dependencies
  assert.equal(react, reactVersion, project)
  assert.equal(reactDOM, reactVersion, project)
}

function checkReactDev(preview) {
  assert.equal(preview.React.version, reactVersion)
  assert.equal(preview.ReactDOM.version, reactVersion)
  assert(Object.isFrozen(preview.React.createElement('p').props), 'React doit être en mode développement')
}

async function checkHydration(frame) {
  const doc = frame.contentDocument
  const root = doc.getElementById('root')
  const increment = root.querySelector('button')
  const score = root.querySelector('output')
  assert.equal(score.textContent, '0')
  increment.click()
  await pauseForRender()
  assert.equal(score.textContent, '0')
  doc.getElementById('start').click()
  await pauseForRender()
  assert.equal(root.querySelector('button'), increment)
  assert.equal(root.querySelector('output'), score)
  assert.equal(score.textContent, '0')
  increment.click()
  await pauseForRender()
  assert.equal(score.textContent, '1')
}

async function checkReactHtml(page) {
  const block = id => page.querySelector('#slide-' + id + ' .prose > pre code').textContent.trim()
  const html = block(1)
  assert(!html.includes('text/babel'))
  assert(html.includes('https://esm.sh/react@' + reactVersion + '?dev'))
  assert(html.includes('https://esm.sh/react-dom@' + reactVersion + '/client?dev'))
  const local = page.querySelector('#slide-1 details pre code').textContent.trim()
  const starter = html.replace(/<script type="module">[\s\S]*?<\/script>/, local)
  const path = resolve(docs, 'exemples/index.html')
  for (const step of [1, 2, 3]) {
    const source = step === 1 ? starter : starter.replace(/root\.render\(.*\)/, block(step))
    const preview = await load(path, source)
    try {
      checkReactDev(preview)
      const root = preview.document.getElementById('root')
      if (step === 1) {
        assert.equal(root.querySelector('h1').textContent, 'Bonjour React !')
        continue
      }
      const button = root.querySelector('button')
      assert.equal(button.textContent, '+1')
      assert.equal(button.disabled, step === 2)
      if (step === 3) {
        for (let count = 0; count <= 5; count++) {
          assert.equal(root.querySelector('output').textContent, String(count))
          assert.equal(button.disabled, count === 5)
          button.click()
          await pauseForRender()
        }
      }
    } finally { preview.close() }
  }
}

async function checkVisibility(w) {
  const doc = w.document
  for (const type of ['password', 'text', 'password']) {
    assert.equal(doc.querySelector('input').type, type)
    assert.equal(doc.querySelector('output').textContent, String(type === 'text'))
    doc.querySelector('button').click()
    await pauseForRender()
  }
}

async function checkProfile(w) {
  const doc = w.document
  const input = doc.querySelector('input')
  const values = () => [...doc.querySelectorAll('output')].map(field => field.textContent)
  assert.deepEqual(values(), ['Ada', '20'])
  Object.getOwnPropertyDescriptor(w.HTMLInputElement.prototype, 'value').set.call(input, 'Lin')
  input.dispatchEvent(new w.Event('input', { bubbles: true }))
  await pauseForRender()
  assert.deepEqual(values(), ['Lin', '20'])
  doc.querySelector('button').click()
  await pauseForRender()
  assert.deepEqual(values(), ['Lin', '21'])
}

async function checkCart(w, limited = false) {
  const doc = w.document
  const buttons = doc.querySelectorAll('button')
  const steps = limited ? [[0,1],[0,2],[0,3],[0,3]] : [[0,1],[0,2],[1,1],[2,0],[1,0]]
  for (const [action, amount] of steps) {
    buttons[action].click()
    await pauseForRender()
    assert.deepEqual([...doc.querySelectorAll('output')].map(field => field.textContent),
      [String(amount), amount * 3 + ' €'])
  }
}

async function checkArticles(w, broken = false) {
  const doc = w.document
  const [a,b] = doc.querySelectorAll('button')
  const pending = new Map()
  w.setTimeout = (fn, delay) => { pending.set(delay, fn); return delay }
  w.clearTimeout = id => pending.delete(id)
  a.click()
  await pauseForRender()
  assert(pending.has(2200))
  b.click()
  await pauseForRender()
  assert.equal(pending.has(2200), broken)
  pending.get(350)()
  await pauseForRender()
  assert.equal(doc.querySelector('[role=status]').textContent,'Une balade à vélo')
  if (broken) pending.get(2200)()
  await pauseForRender()
  assert.equal(doc.querySelector('output').textContent,'velo')
  assert.equal(doc.querySelector('[role=status]').textContent, broken ? 'Le marché du port' : 'Une balade à vélo')
}

async function checkSearch(w, full = true) {
  const doc = w.document
  const field = doc.querySelector('input')
  const setValue = Object.getOwnPropertyDescriptor(w.HTMLInputElement.prototype, 'value').set
  const waitForRender = () => new Promise(resolve => setTimeout(resolve, 25))
  for (const [query, expected] of [[' N ', ['Lyon','Nantes','Nice']], [' NI ', ['Nice']], ['xyz', []], ['', ['Lyon','Nantes','Nice']]]) {
    if (query) {
      setValue.call(field, query)
      field.dispatchEvent(new w.Event('input', { bubbles: true }))
    } else {
      doc.querySelector('button').click()
      if (full) assert.equal(doc.activeElement,field)
    }
    await waitForRender()
    assert.deepEqual([...doc.querySelectorAll('li')].map(li=>li.textContent.split(' · ')[0]),expected)
    assert.equal(doc.querySelector('[role=status]').textContent,
      expected.length ? expected.length + (expected.length === 1 ? ' résultat' : ' résultats') : 'Aucun résultat')
    if (full) assert.equal(doc.title, expected.length + (expected.length === 1 ? ' résultat' : ' résultats'))
  }
}
async function checkStudentPanel(w, bothKept = false) {
  const doc = w.document
  const toggle = doc.querySelector('main > button')
  const fields = () => [...doc.querySelectorAll('input')]
  const wait = () => new Promise(resolve => setTimeout(resolve, 25))
  const setValue = Object.getOwnPropertyDescriptor(w.HTMLInputElement.prototype, 'value').set
  assert.equal(fields().length, 2)
  for (const name of ['Lin', 'Ada']) {
    const original = fields()
    for (const field of original) {
      setValue.call(field, name)
      field.dispatchEvent(new w.Event('input', { bubbles: true }))
    }
    await wait()
    toggle.click()
    await wait()
    assert.equal(fields().length, 0)
    toggle.click()
    await wait()
    assert.deepEqual(fields().map(field=>field.value), [name, bothKept ? name : ''])
    assert.notEqual(fields()[0], original[0])
  }
}

async function checkCounter(w, fixed) {
  const doc = w.document
  const click = async label => {
    const button = doc.querySelector('#root button')
    assert.equal(button?.textContent, label)
    button.click()
    await new Promise(resolve => setTimeout(resolve, 35))
  }
  await click('Afficher le compteur')
  if (fixed) {
    for (const value of ['0','1','2']) {
      if (value !== '0') await click('+1')
      assert.equal(doc.querySelector('output')?.textContent, value)
    }
  } else {
    assert.match(doc.querySelector('#root [role=alert]')?.textContent || '', /Le nombre de Hooks a changé/)
    await click('Rejouer')
    assert.equal(doc.querySelector('#root button').textContent, 'Afficher le compteur')
  }
}

async function checkHookOrder(path, card) {
  const lab = card.querySelector('[data-counter-source]').closest('[data-lab]')
  const editor = lab.querySelector('textarea')
  const initial = editor.value
  const frame = lab.querySelector('iframe')
  const fixedCode = lab.querySelector('[data-correction]').content.textContent
  const excerpt = card.querySelector('.prose > pre code').textContent.trim()
  const normalize = text => text.replace(/\s+/g,' ').trim()
  assert(normalize(fixedCode).includes(normalize(excerpt)), 'Extrait différent de la correction du compteur')
  await checkCounter(frame.contentWindow, false)
  for (const fixed of [false, true]) {
    lab.querySelector(fixed ? '[data-fix]' : '[data-run]').click()
    assert.equal(lab.querySelector('[data-counter-source]').textContent, editor.value)
    assert.equal(editor.value.indexOf('React.useState(0)') < editor.value.indexOf('if (!visible)'), fixed)
    const preview = await load(path, frame.srcdoc)
    try { await checkCounter(preview, fixed) } finally { preview.close() }
  }
  const reset = new Promise(resolve => frame.addEventListener('load', resolve, {once:true}))
  lab.querySelector('[data-original]').click()
  await reset
  await new Promise(resolve=>setTimeout(resolve,30))
  assert.equal(frame.contentDocument.querySelector('#root button')?.textContent,'Afficher le compteur')
  assert.equal(editor.value, initial)
  assert.equal(lab.querySelector('[data-counter-source]').textContent, initial)
  assert(!frame.hasAttribute('srcdoc'))
}

async function checkPanelEditor(path, card) {
  const editor = card.querySelector('textarea')
  const assignment = card.querySelectorAll('pre code')[2].textContent.trim()
  for (const bothKept of [false,true]) {
    if (bothKept) {
      const replacement = [...card.querySelectorAll('p code')].find(el=>el.textContent.startsWith('<StudentPanel label="B"'))
      assert(replacement)
      editor.value = editor.value.replace(assignment, replacement.textContent)
    }
    card.querySelector('[data-run]').click()
    const preview = await load(path, card.querySelector('iframe').srcdoc)
    try { await checkStudentPanel(preview, bothKept) } finally { preview.close() }
  }
}

async function checkConnections(w, expected) {
  const doc = w.document
  const [simulate, toggle] = doc.querySelectorAll('button')
  const count = () => Number(doc.querySelector('output').textContent)
  const click = async button => {
    button.click()
    await new Promise(resolve => setTimeout(resolve, 25))
  }
  assert.equal(count(), 0)
  for (const [step, value] of expected.entries()) {
    if (step > 0) await click(toggle)
    assert.equal(toggle.textContent, step === 1 ? 'Reprendre l’écoute' : 'Arrêter l’écoute')
    await click(simulate)
    assert.equal(count(), value)
  }
}
async function checkNotes(w, corrected) {
  const doc = w.document
  const pause = () => new Promise(resolve => setTimeout(resolve, 25))
  const ada = doc.getElementById('ada')
  Object.getOwnPropertyDescriptor(w.HTMLInputElement.prototype, 'value').set.call(ada, 'À revoir')
  ada.dispatchEvent(new w.Event('input', { bubbles: true }))
  await pause()
  doc.querySelector('button').click()
  await pause()
  assert.equal(doc.querySelector('input').id, 'lin')
  assert.equal(doc.getElementById('ada').value, corrected ? 'À revoir' : '')
  assert.equal(doc.getElementById('lin').value, corrected ? '' : 'À revoir')
  assert.equal(doc.querySelector('strong').textContent, 'Total de la classe · 2')
}

async function checkStateExamples(path, page) {
  const lab = page.querySelector('#slide-2 [data-lab]')
  const editor = lab.querySelector('textarea')
  const original = editor.value
  const handlers = page.querySelector('#slide-5 pre code').textContent
  const card = page.querySelector('#slide-7 pre code').textContent
  for (const [source, expected] of [
    ...['replaceTwice', 'incrementTwice'].map((name, index) => [
      original.replace('  return (', handlers + '\n  return (')
        .replace('onClick={() => setCount(previousCount => previousCount + 1)}', 'onClick={' + name + '}'),
      index + 1
    ]),
    [card, 1], [card.replace('...show,', ''), 1]
  ]) {
    editor.value = source
    lab.querySelector('[data-run]').click()
    const preview = await load(path, lab.querySelector('iframe').srcdoc)
    try {
      preview.document.querySelector('button').click()
      await new Promise(resolve => setTimeout(resolve, 25))
      assert.equal(Number(preview.document.querySelector('output').textContent), expected)
      if (source.includes('function Concert')) assert.equal(preview.document.querySelector('strong').textContent, source === card ? 'Jazz' : '')
    } finally {
      preview.close()
    }
  }
  editor.value = original
}

async function checkGuideDemo(w, slide, broken = false) {
  const doc = w.document
  const pause = () => new Promise(resolve => setTimeout(resolve, 25))
  const buttons = [...doc.querySelectorAll('button')]
  const fields = [...doc.querySelectorAll('input')]
  const scores = () => [...doc.querySelectorAll('output')].map(el => el.textContent)
  async function click(index) {
    buttons[index].click()
    await pause()
  }
  async function type(index, value) {
    const setter = Object.getOwnPropertyDescriptor(w.HTMLInputElement.prototype, 'value').set
    setter.call(fields[index], value)
    fields[index].dispatchEvent(new w.Event('input', { bubbles: true }))
    await pause()
  }
  assert.equal(doc.querySelector('#erreur').textContent, '', 'Fiche ' + slide)
  if (slide === 4) {
    await click(0)
    assert.deepEqual(scores(), ['1','0'])
    await click(2)
    assert.deepEqual(scores(), broken ? ['5','5'] : ['4','5'])
    await click(2)
    assert.deepEqual(scores(), ['1','0'])
  } else if (slide === 5) {
    const labels = [...doc.querySelectorAll('label')]
    assert.equal(labels[0].control, fields[0])
    assert.equal(labels[1].control, fields[broken ? 0 : 1])
    await type(0, 'Ada')
    await type(1, 'Lin')
    await click(1)
    assert.equal(doc.activeElement, fields[1])
    assert.equal(fields[1].value, '')
    await type(1, 'Léa')
    assert.deepEqual(fields.map(field => field.value), ['Ada', 'Léa'])
  } else if (slide === 7) {
    const names = () => [...doc.querySelectorAll('li')].map(el => el.textContent.trim())
    await type(0, 'Lin')
    assert.deepEqual(names(), broken ? ['Ada','Lin'] : ['Lin'])
    if (broken) return
    await click(0)
    assert.deepEqual(names(), ['Lin · 0 / 5'])
    await type(0, 'Ada')
    assert.deepEqual(names(), ['Ada · 2 / 5'])
  } else if (slide === 8) {
    checkReactDev(w)
    await type(0, 'Ada')
    for (const result of ['Inscription confirmée pour Ada.', 'Saisissez un nom.']) {
      await click(0)
      assert.equal(buttons[0].disabled, true)
      assert.equal(buttons[0].textContent, 'Envoi…')
      for (let i = 0; i < 120 && buttons[0].disabled; i++) await pause()
      assert.equal(buttons[0].disabled, false)
      assert.equal(doc.querySelector('[role=status]').textContent, result)
      assert.equal(fields[0].value, '')
    }
  } else if (slide === 9) {
    assert.deepEqual(scores(), ['2'])
    await click(0)
    assert.deepEqual(scores(), [broken ? '2' : '1'])
    if (broken) return
    await click(0)
    assert.deepEqual(scores(), ['0'])
    assert.equal(buttons[0].disabled, true)
    assert.equal(buttons[0].textContent, 'Complet')
  }
}

// Vérification facultative hors du support diffusé.
function privateExample(number) {
  const folder = process.env.REACT_ANSWERS_DIR
  if (!folder) return null
  const source = fs.readFileSync(resolve(folder, number+'.md'), 'utf8')
  return source.split('```jsx\n')[1].split('```')[0]
}

async function checkPractice(page, path) {
  const wait = () => new Promise(resolve => setTimeout(resolve, 30))
  const timer = page.querySelector('#slide-9 [data-lab]')
  const catalog = page.querySelector('#slide-11 [data-lab]')
  const preview = async (lab, code) => {
    lab.querySelector('textarea').value = code
    lab.querySelector('[data-run]').click()
    return load(path, lab.querySelector('iframe').srcdoc)
  }
  const example = privateExample('10')
  for (const countdown of example ? [false, true] : [false]) {
    const source = countdown ? example.replace('duration = 30','duration = 3') : timer.querySelector('textarea').value
    const w = await preview(timer, source)
    try {
      const tasks = new Set()
      w.setInterval = (fn, delay) => {
        assert.equal(delay, 1000)
        tasks.add(fn)
        return fn
      }
      w.clearInterval = fn => tasks.delete(fn)
      const [play, restart] = w.document.querySelectorAll('button')
      const read = () => w.document.querySelector('output').textContent
      const tick = async () => { for (const fn of tasks) fn(); await wait() }
      assert.equal(read(),countdown ? '3 s' : '0')
      play.click()
      await wait()
      await tick()
      assert.equal(read(),countdown ? '2 s' : '1')
      for (let i=0;i<2;i++) {
        play.click()
        await wait()
        assert.equal(tasks.size,0)
        play.click()
        await wait()
        assert.equal(tasks.size,1)
      }
      await tick()
      await tick()
      if (countdown) {
        assert.equal(read(),'Temps écoulé')
        assert(play.disabled)
        assert.equal(tasks.size,0)
        restart.click()
        await wait()
        assert.equal(read(),'3 s')
        assert.equal(tasks.size,0)
      } else assert.equal(read(),'3')
    } finally { w.close() }
  }
  const original = catalog.querySelector('textarea').value
  const solution = page.querySelector('#slide-11 pre code').textContent.trim()
  for (const mode of ['simple', 'memo', 'broken']) {
    const code = mode === 'simple' ? original : original.replace('const results = searchCourses(query)', mode === 'memo' ? solution : solution.replace('[query]', '[]'))
    const w = await preview(catalog, code)
    try {
      const doc = w.document
      const field = doc.querySelector('input')
      const setter = Object.getOwnPropertyDescriptor(w.HTMLInputElement.prototype,'value').set
      const type = async value => {
        setter.call(field,value)
        field.dispatchEvent(new w.Event('input', { bubbles:true }))
        await wait()
      }
      let calls = 0
      w.console.count = () => calls++
      await type('CSS')
      assert.equal(doc.querySelector('strong').textContent, mode === 'broken' ? '20000 résultat(s)' : '5000 résultat(s)')
      calls = 0
      for (let i=0;i<2;i++) { doc.querySelector('button').click(); await wait() }
      assert.equal(calls, mode === 'simple' ? 2 : 0)
      await type('React')
      if (mode !== 'broken') assert.match(doc.querySelector('p').textContent,/^React/)
      await type('XYZ')
      assert.equal(doc.querySelector('strong').textContent, mode === 'broken' ? '20000 résultat(s)' : '0 résultat(s)')
    } finally { w.close() }
  }
}

async function checkGuideExamples(path, page, targets) {
  const changes = new Map([
    [4, ['5 - count', '5']],
    [5, ['React.useId()', "'search'"]],
    [7, ['[query]', '[]']],
    [8, null],
    [9, ["events.dispatchEvent(new Event('change'))", '']]
  ])
  for (const [slide, number] of targets) {
    const change = changes.get(slide)
    const card = page.querySelector('#slide-' + number)
    const frame = card.querySelector('iframe')
    const editor = card.querySelector('textarea')
    const source = editor.value
    const normalize = text => text.replace(/\s+/g,' ').trim()
    for (const block of card.querySelectorAll('pre code')) {
      assert(normalize(source).includes(normalize(block.textContent)), 'Extrait différent de la démo ' + slide)
    }
    await checkGuideDemo(frame.contentWindow, slide)
    if (change) {
      editor.value = source.replace(...change)
      assert.notEqual(source, editor.value)
    }
    card.querySelector('[data-run]').click()
    const preview = await load(path, frame.srcdoc)
    try {
      await checkGuideDemo(preview, slide, Boolean(change))
    } finally {
      preview.close()
      editor.value = source
    }
  }
}

async function checkEffectEditor(path, lab) {
  const editor = lab.querySelector('textarea')
  const original = editor.value
  for (const cleanup of [true, false]) {
    if (!cleanup) editor.value = original.split('\n').filter(line => !line.includes('removeEventListener')).join('\n')
    lab.querySelector('[data-run]').click()
    const demo = await load(path, lab.querySelector('iframe').srcdoc)
    try {
      await checkConnections(demo, cleanup ? [1, 1, 2] : [1, 2, 4])
    } finally {
      demo.close()
    }
  }
  const frame = lab.querySelector('iframe')
  const reloaded = new Promise(resolve => frame.addEventListener('load', resolve, { once: true }))
  lab.querySelector('[data-reset]').click()
  await reloaded
  // createRoot affiche le composant après le chargement du document.
  for (let i=0; i<50 && !frame.contentDocument.querySelector('output'); i++) {
    await new Promise(resolve => setTimeout(resolve, 10))
  }
  assert.equal(editor.value, original)
  await checkConnections(frame.contentWindow, [1, 1, 2])
}
async function checkMenu(path, page) {
  const menu = page.querySelector('#slide-4 [data-lab]')
  for (const free of [false, true]) {
    await runExample(path, menu, w => {
      const dishes = [...w.document.querySelectorAll('article')]
      assert.deepEqual(dishes.map(dish => dish.querySelector('strong').textContent),
        ['Risotto · 12 €', free ? 'Soupe · 0 €' : 'Soupe · 8 €'])
      assert.equal(dishes[1].querySelector('p').textContent, 'Courge et noisettes')
    }, code => free ? code.replace('name="Soupe"', 'name="Soupe" price={0}') : code)
  }
}

async function checkTickets(w) {
  const buttons = [...w.document.querySelectorAll('button')]
  const seats = () => [...w.document.querySelectorAll('output')].map(el => el.textContent)
  assert.deepEqual(seats(), ['2','1'])
  buttons[1].click()
  await pauseForRender()
  assert.deepEqual(seats(), ['2','0'])
  assert(buttons[1].disabled)
  assert.equal(buttons[1].textContent, 'Complet')
  buttons[0].click()
  await pauseForRender()
  assert.deepEqual(seats(), ['1','0'])
}

async function checkClock(w) {
  const button = w.document.querySelector('button')
  assert(w.document.querySelector('output'))
  button.click()
  await pauseForRender()
  assert(!w.document.querySelector('output'))
  const timers = new Set()
  w.setInterval = (fn, delay) => {
    assert.equal(delay, 1000)
    timers.add(fn)
    return fn
  }
  w.clearInterval = fn => timers.delete(fn)
  button.click()
  await pauseForRender()
  assert.equal(timers.size, 1)
  assert(w.document.querySelector('output').textContent)
  button.click()
  await pauseForRender()
  assert.equal(timers.size, 0)
}

async function checkDistance(w) {
  const field = w.document.querySelector('input')
  const result = () => w.document.querySelector('output').textContent.trim()
  assert.equal(result(), '200 cm')
  for (const value of ['3', '0']) {
    Object.getOwnPropertyDescriptor(w.HTMLInputElement.prototype, 'value').set.call(field, value)
    field.dispatchEvent(new w.Event('input', { bubbles: true }))
    await pauseForRender()
    assert.equal(result(), Number(value) * 100 + ' cm')
  }
  w.document.querySelector('button').click()
  await pauseForRender()
  assert.equal(result(), 'cm')
}

function checkDiagram(figure) {
  const name = figure.dataset.diagram
  const get = selector => figure.querySelector(selector)
  const click = action => get('[data-do="' + action + '"]').click()
  const check = (key, value) => {
    const fields = figure.querySelectorAll('[data-out="' + key + '"]')
    assert(fields.length, name + ' · ' + key)
    for (const field of fields) assert.equal(field.textContent, String(value), name + ' · ' + key)
  }
  assert(get('figcaption') && get('[role=status]'), name)
  switch (name) {
    case 'dom':
      click('add'); check('count', 3); check('shown', 0)
      click('write'); check('shown', 3)
      click('restart'); check('count', 2); check('shown', 0)
      break
    case 'jsx':
      click('change'); check('n', 3)
      break
    case 'trees':
      click('lin')
      assert.equal(figure.querySelectorAll('.dg-fork > div:nth-child(2).dg-highlight').length, 2)
      break
    case 'state':
      click('ada'); check('shared', 1); check('ada', 1); check('lin', 0)
      break
    case 'render':
      for(let i=0;i<3;i++) click('step')
      check('view', 3); check('dom', 2)
      click('step'); check('dom', 3); check('screen', 2)
      click('step'); check('screen', 3)
      break
    case 'props':
      click('lin'); check('ada', 2); check('lin', 1); check('total', 3)
      for(let i=0;i<6;i++) click('lin')
      check('lin', 5); check('total', 7)
      break
    case 'ref':
      click('toggle'); assert(!get('input'))
      click('toggle'); click('focus'); assert.equal(figure.ownerDocument.activeElement, get('input'))
      break
    case 'effect':
      for(const value of [1,0,0,0]) { click('step'); check('active',value) }
      break
    case 'memo':
      click('theme'); check('memo', 1); check('all', 2)
      click('query'); check('memo', 2)
      break
    case 'context':
      click('mode'); check('mode', '4 restants')
      break
    case 'keys':
      click('sort'); check('pos0', 'Lin'); check('posnote0','À revoir'); check('idnote1','À revoir')
      break
    case 'store':
      click('lin'); check('selected','Lin')
      click('clear'); check('selected','aucune')
      break
    case 'cache':
      click('step'); check('server',2); check('cached',3)
      click('step'); check('reads',1)
      click('step'); check('cached',2); check('reads',2)
      break
    default: throw new Error('Schéma sans test · ' + name)
  }
}

async function verify() {
  const diagrams = new Set()
  let total=0, quiz=0, links=0
  const exercises = new Map()
  const index = new Map()
  for (const file of fs.readdirSync(docs).filter(f=>f.endsWith('.html'))) {
    const path = resolve(docs,file)
    const w=await load(path)
    const $=q=>w.document.querySelector(q)
    const all=q=>[...w.document.querySelectorAll(q)]
    for(const node of all('[src], [href]')) {
      const url=node.getAttribute('src') || node.getAttribute('href')
      if(url.startsWith('http')) continue
      const [base,hash]=url.split('?')[0].split('#')
      const target=base?resolve(dirname(path),base):path
      assert(fs.existsSync(target),file+' → '+url)
      if(hash){
        const id=/^\d+$/.test(hash)?'slide-'+hash:hash
        assert(fs.readFileSync(target,'utf8').includes('id="'+id+'"'),file+' → '+url)
      }
      links++
    }
    for (const figure of all('[data-diagram]')) {
      checkDiagram(figure)
      diagrams.add(figure.dataset.diagram)
    }
    if(file==='index.html'){
      assert.equal(all('.path-card').length,42)
      assert.deepEqual(all('#j2 .path-card').slice(0,2).map(a=>a.getAttribute('href')), ['regles-hooks.html','guide-hooks.html'])
      assert.deepEqual(all('#j3 .path-card').map(a=>a.getAttribute('href')), [
        'intro-tanstack-router.html', 'api.html', 'recherche.html', 'contexte.html',
        'mini-blog.html', 'jwt.html', 'jwt-tanstack-router.html', 'jwt-refresh.html',
        'jwt-cors.html', 'jeton-bearer.html', 'session.html', 'acces.html', 'qcm-3.html'
      ])
      assert.equal(all('#installation').length,1)
      assert.equal($('#installation h2').textContent,'Installation')
      assert.equal(all('a[href*="localhost:5173"]').length,1)
      assert($('#installation a[href="http://localhost:5173/"]'))
      assert.match($('#installation').textContent,/docker compose up --build/)
      assert.deepEqual(all('#suite .path-card').map(a=>a.getAttribute('href')), ['zustand.html','tanstack-query.html','tanstack-router.html','monty-hall.html','dashboard-securise.html','ssr.html','deploiement.html'])
      assert.equal($('#suite a[href="deploiement.html"] .step-number').textContent, '5 ateliers')
      assert.equal($('#suite a[href="ssr.html"] .step-number').textContent, 'Démonstration')
      for(let i=0;i<6;i++) $('[data-plus]').click()
      assert.equal($('output').textContent,'5')
      $('.reset').click()
      assert.equal($('output').textContent,'0')
    } else {
      assert.equal(all('a[href*="localhost:5173"], .work-files').length,0,file)
      assert.doesNotMatch(w.document.body.textContent,/sandbox|Ouvrir la fiche \d+/i,file)
      if (file !== 'jwt-cors.html') assert.doesNotMatch(w.document.body.textContent,/docker compose/i,file)
      const slides = all('article.slide-card')
      total+=slides.length
      for(const slide of all('article.exercise')){
        assert.equal(slide.querySelector('details, .work-files'),null,file)
        assert.doesNotMatch(slide.textContent,/À rendre|À préparer|Départ —|Indices progressifs|exercices\/\d{2}\//)
        const number = slide.id.slice('slide-'.length)
        const title = slide.querySelector('h2').textContent
        assert.equal($(`[data-slide-link="${number}"]`).textContent, title)
        const id = title.match(/\d{2}[A-E]?/)[0]

        const activity = activities.find(row => row.id === id)
        assert(activity, title)
        assert.equal(activity.chapter, file+'#'+number)
        assert.equal(title, `${activity.kind} ${id} · ${activity.title}`)
        assert.equal(slide.querySelector('.question-kicker').firstChild.textContent, activity.level + (activity.optional ? ' · Facultatif' : ''))
        for (const path of activity.files) assert(!slide.textContent.includes(path),path)
        if (activity.command) assert(!slide.textContent.includes(activity.command))
        const firstLine = activity.task.split('\n')[0].replaceAll('`','')
        assert.equal(slide.querySelector('.prose > p').textContent, firstLine, title)

        exercises.set(file+'#'+number, title)
      }
      if (file === 'react-html.html') await checkReactHtml(w.document)
      if (file === 'vite.html') {
        assert.doesNotMatch($('.content-column').textContent, /hydrateRoot|hydratation/i)
        assert(slides.at(-1).classList.contains('exercise'))
      }
      assert.doesNotMatch(w.document.body.textContent, /\bReact Router\b|\bBrowserRouter\b|from ['"]react-router['"]/i, file)
      assert(!$('a[href*="reactrouter.com"]'), file)
      if (file === 'intro-tanstack-router.html') {
        assert($('.chapter-end a[href="api.html"]'))
        assert($('.prose a[href="exemples/mini-blog.zip"]'))
        assert.equal(all('.prose figure.route-map').length, 2)
        assert($('#slide-5 a[href="exemples/use-navigate.html"]'))
        assert($('#slide-5 a[href="exemples/use-navigate.zip"]'))
        assert.equal(all('#slide-5 .delete-outcomes strong').length, 2)
        const snippet = $('#slide-5 pre code').textContent
        assert.match(snippet, /setTimeout\(\(\) => \{[\s\S]*if \(simulateError\)[\s\S]*return[\s\S]*navigate\(\{ to: '\/products'[\s\S]*\}, 2000\)/)
        const demo = fs.readFileSync(resolve(__dirname, 'departs/use-navigate/main.jsx'), 'utf8')
        assert(demo.replace(/^  /gm, '').includes(snippet.trim()), 'La simulation doit reprendre le code de la fiche')

        assert.equal(all('.prose iframe, .prose button, .prose textarea, [data-lab]').length, 0)
        for (const name of ['createRootRoute', 'createRouter', 'RouterProvider', 'Link', 'Outlet',
                            'articleRoute.useParams()', 'useNavigate', 'TanStackRouterDevtools'])
          assert($('.content-column').textContent.includes(name), name)
      }
      if (file === 'mini-blog.html') {
        assert($('.chapter-end a[href="jwt.html"]'))
        assert.match(slides.at(-1).querySelector('h2').textContent, /^Exercice 21A/)
        assert.match(slides.at(-1).textContent, /Surprise/)
      }
      const sequence = ['jwt.html', 'jwt-tanstack-router.html', 'jwt-refresh.html', 'jwt-cors.html', 'jeton-bearer.html']
      if (sequence.slice(0, -1).includes(file)) {
        const step = sequence.indexOf(file)
        assert.equal($('.chapter-end a').getAttribute('href'), sequence[step + 1])
        assert.equal(all('.prose iframe, .prose button, .prose textarea, [data-lab], [data-diagram]').length, 0)
        assert.equal(all('.prose figure.route-map').length, 1)
        assert.equal(all('.prose a[href$=".zip"]').length, 1)
        assert.equal(slides.length, file === 'jwt-cors.html' ? 6 : 7)
        assert.equal(slides.at(-1).querySelector('h2').textContent.split(' ')[1], ['21B','21C','21D','21E'][step])
      }
      if (file === 'tanstack-query.html') assert($('.chapter-end a[href="tanstack-router.html"]'))
      const routingSequence = ['tanstack-router.html', 'monty-hall.html', 'dashboard-securise.html', 'ssr.html']
      if (routingSequence.slice(0, -1).includes(file)) {
        const next = routingSequence[routingSequence.indexOf(file) + 1]
        assert.equal($('.chapter-end a').getAttribute('href'), next)
        assert.equal(all('.prose iframe, .prose button, .prose input, .prose textarea, [data-lab], [data-diagram]').length, 0)
        assert.equal(all('.prose figure.route-map').length, file === 'tanstack-router.html' ? 3 : 2)
        if (file === 'monty-hall.html') {
          assert.match($('#slide-3').textContent, /38B · Le paradoxe de Monty Hall/)
          assert.match($('#slide-3').textContent, /monty\/statistiques\/\$nombreParties/)
          assert.match($('#slide-5').textContent, /statsRoute\.useLoaderData\(\)/)
          assert.equal(all('#slide-6 ol li').length, 6)
          assert.match($('#slide-7').textContent, /GET \/api\/monty\/10000/)
        }
        if (file === 'tanstack-router.html') {
          assert.match($('#slide-9').textContent, /concertRoute.useLoaderData\(\)/)
          assert.match($('#slide-11').textContent, /amis\/\$nombre/)
          assert.match($('#slide-12').textContent, /pendingComponent/)
        }
        assert($('link[href="assets/routes.css"]'))
      }
      if (file === 'ssr.html') {
        assert.match($('#slide-1').textContent, /rendu côté serveur/i)
        await checkHydration($('#slide-2 iframe'))
        assert($('.chapter-end a[href="deploiement.html"]'))
      }
      if (file === 'deploiement.html') {
        assert.equal(all('.prose figure.route-map').length, 3)
        assert.equal(all('.prose iframe, .prose button, .prose textarea, [data-lab], [data-diagram]').length, 0)
        assert.match($('#slide-2').textContent, /npm run build\s+npm run preview/)
        assert.match($('#slide-5').textContent, /git push/)
        assert.match($('#slide-6 .language-jsx').textContent, /path: '\/dashboard'/)
        const config = JSON.parse($('#slide-7 .language-json').textContent)
        assert.deepEqual(config.rewrites, [{ source: '/(.*)', destination: '/index.html' }])
        assert.match($('#slide-8 .language-js').textContent, /export default app/)
        const { rewrites } = JSON.parse($('#slide-10 .language-json').textContent)
        assert.deepEqual(rewrites, [
          { source: '/api/:path*', destination: 'https://mon-react-api.vercel.app/api/:path*' },
          { source: '/login', destination: '/index.html' },
          { source: '/dashboard', destination: '/index.html' }
        ])
        for (const name of ['JWT_SECRET', 'FRONTEND_ORIGIN', 'DEMO_PASSWORD']) {
          assert($('#slide-11').textContent.includes(name))
          assert($('#slide-13').textContent.includes(name))
        }
        assert($('#slide-12 a[href="exemples/vercel-jwt.zip"]'))
        assert($('.chapter-end a[href="index.html"]'))
      }
      if (file === 'jsx.html') {
        const html = $('#slide-2 .prose > pre code').textContent
        assert(html.includes('react@' + reactVersion + '/jsx-runtime?dev'))
        assert(html.includes('react-dom@' + reactVersion + '/client?dev'))
        const local = $('#slide-2 details pre code').textContent
        const preview = await load(resolve(docs, 'exemples/index.html'), local)
        try {
          checkReactDev(preview)
          assert.equal(preview.document.querySelector('#root output').textContent, '2 sur 5')
        } finally { preview.close() }
      }
      if(file==='ressources.html'){
        for(const link of all('#exercices a')){
          const expected = activities[index.size].id
          assert.match(link.textContent,new RegExp('^(Exercice|Atelier) '+expected+' · '))
          index.set(link.getAttribute('href'), link.textContent)
        }
      }
      assert.equal(slides.length,all('[data-slide-link]').length)
      assert.equal(all('article:not([hidden])').length,1)
      $('#next').click()
      assert.equal(w.location.hash,'#2',file)
      $('#previous').click()
      assert.equal(w.location.hash,'#1')
      $('#mode-reading').click()
      assert.equal(all('article:not([hidden])').length,slides.length)
      $('#mode-slides').click()
      all('[data-slide-link]').at(-1).click()
      assert($('#next').disabled)
      for(const q of all('[data-qcm-question]')){
        quiz++
        const submit=q.querySelector('button')
        submit.click()
        assert.equal(q.querySelector('.qcm-feedback').dataset.state,'neutral')
        q.querySelector('[data-qcm-correct=true]').click()
        submit.click()
        assert(submit.disabled)
      }
      if($('.qcm-score'))assert($('.qcm-score').textContent.includes('100 %'))
      assert(!$('.content-column').textContent.includes(':: '),file)
      for (const frame of all('iframe[src*="ateliers/index.html"]')) {
        assert(frame.contentDocument.querySelector('#root h1'), frame.src)
      }
      if($('[data-lab]')){
        if (file === 'qualite.html') {
          const editor = $('[data-lab] textarea')
          await checkNotes($('iframe').contentWindow, false)
          editor.value = editor.value.replace('key={index}', 'key={student.id}')
        }
        const primary = $(file === 'etat.html' ? '#slide-2 [data-lab]' : '[data-lab]')
        primary.querySelector('[data-run]').click()
        const frame=primary.querySelector('iframe')
        const doc=await load(path,frame.srcdoc)
        assert(doc.document.querySelector('button'),file)
        if (file === 'guide-hooks.html') {
          assert.match($('#slide-3 pre code').textContent, /const ada = useCounter\(\)/)
          assert.match($('#slide-4').textContent, /useToggle/)
          assert($('#slide-5 a[href="regles-hooks.html#3"]'))
          assert.equal(all('[data-counter-source]').length, 0)
          const hooks = all('#slide-14 .hook-guide tbody tr td:first-child code').map(el=>el.textContent)
          const expected = 'useState useReducer useOptimistic useContext useRef useImperativeHandle useEffect useLayoutEffect useEffectEvent useInsertionEffect useMemo useCallback useTransition useDeferredValue useId useSyncExternalStore useDebugValue useActionState useFormStatus'.split(' ')
          assert.deepEqual(hooks.sort(),expected.sort())
          await checkSearch(doc, false)
          await checkGuideExamples(path, w.document, [[5,6]])
          await checkPractice(w.document, path)
          await runExample(path, $('iframe[src="exemples/clock.html"]').closest('[data-lab]'), checkClock)
        } else if (file === 'regles-hooks.html') {
          assert.equal($('.chapter-end a').getAttribute('href'), 'guide-hooks.html')
          assert($('#slide-2 .route-map'))
          await checkProfile(doc)
          await checkHookOrder(path, $('#slide-3'))
        } else if (file === 'formulaires.html') {
          await checkDistance(doc)
        } else if (file === 'hooks.html') {
          await checkSearch(doc)
        } else if (file === 'api.html') {
          await checkArticles(doc)
          await runExample(path, primary, w => checkArticles(w, true),
            code => code.replace('return () => clearTimeout(timerId)', ''))
        } else if (file === 'patterns.html') {
          assert($('#slide-1 a[href="guide-hooks.html#3"]'))
          assert($('#slide-1 a[href="patterns.html#6"]'))
          const [usage, effect] = all('#slide-4 pre code')
          assert.match(usage.textContent, /const cities = useCities\(query\)/)
          assert.match(effect.textContent, /return \(\) => controller\.abort\(\)/)
          await checkCart(doc)
          await runExample(path, primary, w => checkCart(w, true),
            code => code.replace('return quantity + 1', 'return Math.min(3, quantity + 1)'))
        } else if (file === 'approfondir.html') {
          await checkPanelEditor(path, $('#slide-6'))
          await checkGuideExamples(path, w.document, [[7,2],[8,3],[9,4]])
          await checkEffectEditor(path, $('#slide-1 [data-lab]'))
        } else if (file === 'contexte.html') {
          await checkGuideExamples(path, w.document, [[4,1]])
        } else if (file === 'qualite.html') {
          await checkNotes(doc, true)
        } else {
          doc.document.querySelector('button').click()
          await new Promise(ok=>setTimeout(ok,10))
          assert.equal(doc.document.querySelector('output').textContent,'1',file)
        }
        doc.close()
        if (file === 'etat.html') {
          await runExample(path, $('#slide-1 [data-lab]'), checkVisibility)
          await checkStateExamples(path, w.document)
          await runExample(path, $('#slide-8 [data-lab]'), checkTickets)
        }
        if (file === 'composants.html') await checkMenu(path, w.document)
      }
    }
    w.close()
  }
  for(let i=1;i<=5;i++){
    const w=await load(resolve(docs,'exemples/0'+i+'.html'))
    const doc=w.document
    if (i > 1) checkReactDev(w)
    for(let n=0;n<6;n++){
      doc.querySelector('button').click()
      await new Promise(ok=>setTimeout(ok,10))
    }
    const values=[...doc.querySelectorAll('output')].map(n=>n.textContent)
    assert.deepEqual(values,i===5?['5','0']:i===4?['5','5']:['5'])
    w.close()
  }
  const search = await load(resolve(docs,'exemples/recherche.html'))
  await checkSearch(search)
  search.close()
  const panel = await load(resolve(docs,'exemples/student-panel.html'))
  await checkStudentPanel(panel)
  panel.close()
  const connections = await load(resolve(docs,'exemples/reconnexions.html'))
  await checkConnections(connections, [1, 1, 2])
  connections.close()
  for (const name of ['correction.zip', 'jour1.zip', 'jour2.zip', 'routes.zip']) {
    assert(!fs.existsSync(resolve(docs, 'exemples', name)), name)
  }
  assert(!fs.existsSync(resolve(__dirname,'ateliers/src/Solution.jsx')))
  for (const name of fs.readdirSync(resolve(docs, 'exemples')).filter(name => name.endsWith('.html'))) {
    const source = fs.readFileSync(resolve(docs, 'exemples', name), 'utf8')
    assert.doesNotMatch(source, /class\s+\w+\s+extends\s+(?:React\.)?(?:Pure)?Component\b/, name)
  }
  assert.equal(index.size,56)
  assert.deepEqual(index,exercises)
  if(errors.length)throw errors[0]
  assert.equal(diagrams.size,13)
  console.log({total,quiz,links,compteurs:5,exercices:index.size,schemas:diagrams.size})
}
verify().catch(e=>{ console.error(errors[0], e); process.exitCode=1 })
