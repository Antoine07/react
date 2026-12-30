const fs = require('node:fs')
const path = require('node:path')
const assert = require('node:assert/strict')
const { JSDOM } = require('jsdom')
const activities = require('../../sandbox-typescript/activities.json')
const root = path.resolve(__dirname, '../../docs/typescript')
const doc = file => new JSDOM(fs.readFileSync(path.join(root,file),'utf8')).window.document
const index = doc('index.html')
assert.equal(index.querySelectorAll('.path-card').length,17)
assert.equal(index.querySelectorAll('#exercices a').length,16)
assert.equal(index.querySelectorAll('#installation').length,1)
let diagrams = 0
for (const item of activities) {
  const page = doc(item.id+'.html')
  const last = page.querySelector('.exercise')
  assert.equal(last.querySelector('h2').textContent,'Exercice '+item.id+' · '+item.title)
  assert.ok(last.textContent.includes(item.task))
  assert.ok(last.textContent.includes(item.test))
  assert.equal(page.querySelectorAll('iframe, .prose button, [data-lab]').length,0)
  assert.doesNotMatch(page.body.textContent,/sandbox|docker compose|@flow|@branches/i)
  assert.ok(index.querySelector('[href="'+item.id+'.html#'+last.id.slice(6)+'"]'))
  diagrams += page.querySelectorAll('figure.route-map').length
  const brief = fs.readFileSync(path.resolve(__dirname,'../../sandbox-typescript/exercices',item.id,'README.md'),'utf8')
  assert.ok(brief.includes(item.task) && brief.includes(item.test))
}
assert.equal(diagrams,6)
const questions = doc('qcm.html').querySelectorAll('[data-qcm-question]')
assert.equal(questions.length,12)
for (const q of questions) assert.equal(q.querySelectorAll('[data-qcm-correct=true]').length,1)
for (const file of fs.readdirSync(root).filter(name=>name.endsWith('.html'))) {
  const page = doc(file)
  for(const node of page.querySelectorAll('[href],[src]')) {
    const href=node.getAttribute('href') || node.getAttribute('src')
    if(href.startsWith('http')) continue
    const [target,id]=href.split('#')
    assert.ok(fs.existsSync(path.resolve(root,target||file)),href)
    if(id)assert.ok((target ? doc(target):page).getElementById(/^\d+$/.test(id)?'slide-'+id:id),file+' → '+href)
  }
}
console.log('TypeScript · 16 exercices, 6 schémas, 12 questions et liens vérifiés')
