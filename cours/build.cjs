const fs = require('node:fs')
process.chdir(__dirname)
const hl = require('highlight.js')
const md = require('markdown-it')({html:true,highlight:(s,lang)=>hl.getLanguage(lang)?hl.highlight(s,{language:lang}).value:''})
const esc = md.utils.escapeHtml
const write = (name,data)=>fs.writeFileSync('../docs/'+name,data)
// Le document isolé de l’éditeur ne peut pas toujours lire les scripts file://.
const runtime = Object.fromEntries(['react','react-dom','jsx','react19'].map(name =>
  [name, fs.readFileSync('../docs/exemples/lib/'+name+'.js','utf8')]))
write('assets/runtime-local.js','window.demoRuntime = '+JSON.stringify(runtime)+';\n')
const pad = n=>String(n).padStart(2,'0')
const days = [
  ['Fondamentaux','Du DOM aux composants','Pourquoi le nombre affiché peut-il être faux après un clic ? Construisez cinq versions du compteur, isolez chaque état avec useState puis réunissez les cartes dans Vite.'],
  ['Interactions','Hooks et formulaires','Ciblez un champ, arrêtez un minuteur et mesurez les tris du catalogue. Construisez ensuite une inscription avec Zod et React Hook Form.'],
  ['Routes et accès','Des routes à l’API privée','Ouvrez une fiche par son URL, partagez un thème avec useContext puis vérifiez les droits sur le serveur.'],
  ['Architecture','Refactoriser le dashboard','Réutilisez la recherche, testez un reducer puis réorganisez le code. L’expérience sur le cache peut attendre la fin du parcours.'],
  ['Qualité','Tests et soutenance','Prouvez qu’un élève conserve sa progression après un filtre, puis défendez vos choix en démonstration.']
]
function page(title,body,chapter) {
  const back=chapter?.optional?'index.html#suite':chapter?.day?'index.html#j'+chapter.day:'index.html'
  return `<!doctype html>
<html lang="fr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="theme-color" content="#f7f8f2"><title>${title} · Le labo React</title>
<link rel="stylesheet" href="assets/site.css"><link rel="stylesheet" href="assets/slides.css"><link rel="stylesheet" href="assets/labo.css">
<noscript><style>.slide-card[hidden]{display:block!important}.slide-card{margin-bottom:24px}.card-controls,.deck-toolbar,.edit-actions,.editor,.qcm-submit{display:none!important}.print-answer{display:block!important}</style></noscript></head>
<body${chapter?' class="deck-page"':''}><a class="skip-link" href="#contenu">Aller au contenu</a>
<header class="site-header"><a class="brand" href="index.html"><span class="brand-icon" aria-hidden="true">r.</span> Le labo React <span class="brand-course">/ CODA</span></a>
<nav class="header-actions" aria-label="Navigation principale">${chapter?`<a class="back-link" href="${back}">← Le parcours</a><button class="icon-button" id="fullscreen" title="Plein écran (F)" aria-label="Passer en plein écran">⤢</button>`:`<a class="back-link" href="#j1">Le parcours</a><a class="back-link" href="projet.html">Projet fil rouge</a><a class="back-link" href="ressources.html">Ressources ↗</a>`}</nav></header>
${body}
<footer class="site-footer"><span>Le labo React / CODA</span><a href="${back}">Retour au parcours ↑</a></footer>
${body.includes('exemples/lib/')?'<script defer src="assets/runtime-local.js"></script>':''}
<script defer src="assets/${chapter?'slides':'accueil'}.js"></script></body></html>`
}
function render(src) {
  return md.render(src.trim()).replaceAll('<table>','<div class="table-wrap"><table>').replaceAll('</table>','</table></div>')
    .replace(/<table>\s*<thead>\s*<tr>\s*<th>Hook<\/th>/g,
      '<table class="hook-guide"><thead><tr><th>Hook</th>')
    .replace(/<p>@atelier ([a-z]+) (\d+) (.+?)<\/p>/g, (_,id,height,title)=>{
      const url='exemples/ateliers/index.html?demo='+id
      return `<iframe title="${title}" src="${url}" style="height:${height}px"></iframe><a class="source" href="${url}" target="_blank" rel="noopener">Ouvrir l’atelier seul ↗</a>`
    })
    .replace(/<p>@demo (\d+)<\/p>/g, (_,i)=>require('./exemples.cjs')(Number(i),esc))
}
const { readBrief } = require('../sandbox-react/src/briefs.js')
const catalog = require('../sandbox-react/src/activities.json')

const hints = new Map(fs.readFileSync('indices.md','utf8').trim().split(/^## /m).slice(1).map(block => {
  const [id,...lines] = block.split('\n')
  return [id,lines.join('\n').trim()]
}))
const activities = new Map(catalog.map(row => {
  const source = fs.readFileSync('../sandbox-react/exercices/' + row.id + '/README.md', 'utf8')
  if (!hints.get(row.id)) throw new Error('Indices absents · ' + row.id)
  return [row.id, { ...readBrief(row, source), hints: hints.get(row.id) }]
}))

function exerciseSlide(id) {
  const item = activities.get(id)
  if (!item) throw new Error('Fiche introuvable · ' + id)
  const paths = item.files.map(file => '<code>' + esc(file) + '</code>').join(' · ')
  const setup = '<p class="work-files"><a target="_blank" rel="noopener" href="http://localhost:5173/#' +
    id + '">Ouvrir la fiche ' + id + ' dans la sandbox ↗</a> · <a href="ressources.html#2">Démarrer la sandbox</a><br>' +
    'Dans <code>sandbox-react</code> · ' + paths + '</p>'
  const command = item.command ? '<p>Dans un terminal ouvert dans <code>sandbox-react</code></p><pre><code>' +
    esc(item.command) + '</code></pre>' : ''
  const demo = id === '12' ? render('@demo 6') : ''
  const html = setup + render(item.task) + command + demo +
    '<details><summary>Indices progressifs</summary>' + render(item.hints) + '</details>'
  return { title: item.heading, html, practice: true, level: item.level + (item.optional ? ' · Facultatif' : '') }
}

function slides(src) {
  return src.trim().split(/^## /m).slice(1).map(block=>{
    const [title,...lines]=block.trim().split('\n')
    const ref = title.match(/^@exercice (\d{2})$/)
    if (ref && !lines.length) return exerciseSlide(ref[1])
    if (/^(@exercice|Exercice |Atelier )/.test(title) || /^:: /m.test(block)) {
      throw new Error('Utiliser uniquement le marqueur de fiche · ' + title)
    }
    return {title, html: render(lines.join('\n')), practice: false}
  })
}

function quiz(day) {
  const [intro,...rows]=fs.readFileSync('qcm'+day+'.md','utf8').trim().split(/^\? /m)
  const items=slides(intro)
  for(const [idx,row] of rows.entries()){
    const [title,choices,why]=row.trim().split('\n')
    const opts=choices.split('|')
    const right=opts.findIndex(v=>v.startsWith('*'))
    if(right<0||opts.length!==4||!why) throw new Error(title)
    items.push({title,html:`<div class="qcm-review"><p class="qcm-intro">Question ${idx+1} sur ${rows.length} · Seul le premier essai compte.</p>
<div class="qcm-question" data-qcm-question><div class="qcm-options" role="radiogroup" aria-label="${esc(title)}">
${opts.map((a,i)=>`<label class="qcm-choice"><input type="radio" name="q${idx}" data-qcm-answer data-qcm-correct="${i===right}" data-qcm-feedback="${esc(why)}"><span>${'ABCD'[i]}. ${esc(a.replace(/^\*/,''))}</span></label>`).join('')}
</div><button class="qcm-submit" data-qcm-submit>Valider ma réponse</button><p class="qcm-feedback" role="status" hidden></p>
<p hidden class="print-answer">Réponse ${'ABCD'[right]}. ${esc(why)}</p></div></div>`})
  }
  return {day,slug:'qcm-'+day,title:'Bilan du jour '+day,kind:'QCM',desc:'Fiche de révision et '+rows.length+' questions corrigées sur '+['le rendu et l’état','les Hooks et la validation','la navigation, le réseau et la session','les choix d’architecture','les tests et la qualité'][day-1]+'.',items}
}
const chapters=days.flatMap((_,i)=>[
  ...fs.readFileSync('j'+(i+1)+'.md','utf8').split(/^# /m).slice(1).map(ch=>{
    const [meta,...content]=ch.split('\n')
    const [slug,title,kind,desc]=meta.split(' | ')
    return {slug,title,kind,desc,day:i+1,items:slides(content.join('\n'))}
  }),quiz(i+1)])
const extensions = [
  ['zustand', 'Zustand · Partager un état', 'Une sélection commune à plusieurs composants, puis une liste de favoris à retrouver en changeant de vue.', 'État partagé'],
  ['tanstack-query', 'TanStack Query · Actualiser les données', 'Réservez une place, observez les lectures puis actualisez la progression du bon groupe après une validation.', 'Données distantes']
].map(([slug,title,desc,kind])=>({slug,title,desc,kind,optional:true,items:slides(fs.readFileSync(slug+'.md','utf8'))}))
const other = [['approfondir','Hooks · Pour aller plus loin','Démonstrations facultatives et repères de version. Retournez au guide pour les exercices essentiels.'],['projet','Projet fil rouge','Un tableau de bord pour suivre les exercices de la promotion.'],['ressources','Exemples et ressources','Pour démarrer, réviser ou retrouver les fichiers du projet.']].map(([slug,title,desc])=>({slug,title,desc,kind:'CODA',items:slides(fs.readFileSync(slug+'.md','utf8'))}))
const exerciseIndex = days.map(([name], dayIndex) => {
  const links = chapters.filter(chapter => chapter.day === dayIndex + 1)
    .flatMap(chapter => chapter.items.map((item, index) => item.practice
      ? `<li><a href="${chapter.slug}.html#${index + 1}">${esc(item.title)}</a></li>` : ''))
  return `<h3>Jour ${dayIndex + 1} · ${name}</h3><ul>${links.join('')}</ul>`
})
exerciseIndex.push('<h3>Approfondissements facultatifs</h3><ul>' + extensions.flatMap(chapter =>
  chapter.items.map((item, index) => item.practice
    ? `<li><a href="${chapter.slug}.html#${index + 1}">${esc(item.title)}</a></li>` : '')).join('') + '</ul>')
other.find(deck => deck.slug === 'ressources').items.push({
  title: 'Exercices et ateliers par numéro',
  html: '<div id="exercices"><p>En <strong>manipulation guidée</strong>, suivez les étapes et observez le résultat. En <strong>application</strong>, adaptez l’exemple à un nouveau besoin. En <strong>exercice autonome</strong>, choisissez et justifiez la solution. Le <strong>projet fil rouge</strong> réunit les étapes du tableau de bord. Chaque fiche fournit aussi son propre point de départ. Essayez avant d’ouvrir les indices, puis vérifiez le résultat avec le scénario de la fiche.</p>' + exerciseIndex.join('') + '</div>'
})
const decks=chapters.concat(other,extensions)
for(const [idx,c] of decks.entries()){
  const {slug,title,day,kind,desc,items}=c
  const n=items.length, next=slug==='qcm-5'?other.find(d=>d.slug==='projet'):slug==='approfondir'?{slug:'guide-hooks',title:'Retour aux quatre Hooks'}:decks[idx+1]||{slug:'index',title:'Le parcours'}
  if(!n||!desc)throw new Error(slug)
  const label=c.optional?'Approfondissement facultatif · '+kind:day?'Jour '+day+' / '+days[day-1][0]+' · '+kind:'React / 3ᵉ année'
  write(slug+'.html',page(title,`<main class="learning-main" id="contenu">
<div class="page-heading"><div><p class="eyebrow">${label}</p><h1>${title}</h1><p>${desc}</p></div><span class="chapter-count">${n} slides</span></div>
<div class="deck-toolbar"><div class="mode-switch" role="group" aria-label="Mode d’affichage"><button id="mode-slides" aria-pressed="true">Slides</button><button id="mode-reading" aria-pressed="false">Lecture continue</button></div>
<div class="toolbar-actions"><button class="text-button" id="print">Imprimer / PDF ↗</button><button class="text-button mobile-only" id="toggle-outline" aria-expanded="false" aria-controls="outline">Sommaire ☰</button></div></div>
<div class="progress-line"><span id="position" role="status" aria-live="polite">Slide 1 sur ${n}</span><span id="progress-label"></span></div><progress id="progress" max="${n}" value="1" aria-label="Progression du chapitre"></progress>
<div class="learning-layout"><aside class="sidebar" id="outline"><p class="sidebar-title">DANS CE CHAPITRE</p><nav class="slide-list" aria-label="Sommaire des slides">
${items.map((s,i)=>`<a class="slide-link" href="#${i+1}" data-slide-link="${i+1}">${s.practice ? '' : '<small>'+pad(i+1)+'</small>'}<span>${esc(s.title)}</span></a>`).join('\n')}</nav>
<p class="keyboard-note"><kbd>←</kbd> <kbd>→</kbd> Naviguer · <kbd>F</kbd> Plein écran</p><a class="source-link" href="projet.html">Projet fil rouge ↗</a><a class="source-link" href="ressources.html">Exemples et ressources ↗</a></aside>
<div class="content-column"><div id="slides">
${items.map((s,i)=>`<article id="slide-${i+1}" class="slide-card${s.practice?' exercise':''}" aria-labelledby="titre-${i}" ${i?'hidden':''}>
<p class="question-kicker">${s.practice?esc(s.level):title}<span class="pill">${s.practice ? 'Diapo ' : ''}${pad(i+1)} / ${pad(n)}</span></p>
<div class="prose"><h2 id="titre-${i}">${esc(s.title)}</h2>${s.html}</div>
${i===n-1?`<div class="chapter-end"><a class="button primary" href="${next.slug}.html">${next.title} →</a></div>`:''}</article>`).join('\n')}
</div><nav class="card-controls" aria-label="Navigation des slides"><button class="button" id="previous" disabled>← Précédente</button><span class="page-number" id="page-number"></span><button class="button primary" id="next">Suivante →</button></nav>
</div></div></main>`,c))
}
function card(c){
  const tp=c.kind.startsWith('TP'), quiz=c.kind==='QCM'
  const tasks=c.items.filter(item=>item.practice).map(item=>item.title.split(' · ')[0])
  const label=tasks.length>1 ? 'Exercices '+tasks[0].slice(-2)+' à '+tasks.at(-1).slice(-2) : tasks[0] || 'QCM J'+c.day
  return `<a href="${c.slug}.html" class="path-card ${tp?'problem-card':quiz?'quiz-card':'course-card'}"><span class="card-top"><span class="step-number">${esc(label)}</span><span class="pill">${c.kind}</span></span><h3>${c.title}</h3><p>${c.desc}</p><span class="card-bottom">${c.items.length} slides <span>${tp?'Passer au TP':quiz?'Se tester':'Ouvrir le cours'} ↗</span></span></a>`
}
write('index.html',page('React · 3ᵉ année',`<main class="home" id="contenu"><section class="hero"><div>
<p class="eyebrow"><span class="status-dot"></span>Développement web / 3ᵉ année</p>
<h1>Apprendre React.<br>Du compteur<br><span>au dashboard.</span></h1>
<p class="hero-description">Un clic valide un exercice. Comment garder le compteur, la fiche de l’étudiant et le bilan de la classe à jour&nbsp;?</p>
<div class="actions"><a class="button primary" href="dom.html">Commencer le parcours →</a><a class="button" href="projet.html">Découvrir le projet</a></div>
<p class="hero-note">5 jours · ${chapters.flatMap(c=>c.items).filter(item=>item.practice).length} activités · 2 approfondissements facultatifs</p></div>
<div class="hero-illustration hero-demo"><div class="diagram-heading"><span class="mini-label">Le compteur d’Ada</span><span class="pill">Démo interactive</span></div>
<div class="flow-step"><div><small>01 / ÉVÉNEMENT</small><strong>Valider un exercice</strong></div><button class="button primary" data-plus>+1</button></div>
<div class="flow-connector" aria-hidden="true">↓</div>
<div class="flow-step treatment"><div><small>02 / ÉTAT</small><strong>Nombre de validations</strong></div><span class="counter-value">count = 0</span></div>
<div class="flow-connector" aria-hidden="true">↓</div>
<div class="flow-step"><div><small>03 / RENDU</small><strong data-resultat>Exercices validés</strong></div><div><output aria-label="Exercices validés">0</output> / 5</div></div>
<p class="diagram-caption">Que se passe-t-il au cinquième clic ? <button class="reset">Recommencer</button></p></div></section>
<nav class="path-tabs" aria-label="Jours du parcours">${days.map(([name],i)=>`<a href="#j${i+1}">J${i+1} · ${name}</a>`).join('')}<a href="#suite">Approfondissements</a><a href="ressources.html#exercices">Tous les exercices ↗</a></nav>
<p class="catalogue-legend"><span class="legend-dot course-dot"></span>Cours et exercices<span class="legend-dot problem-dot"></span>Projet fil rouge<span class="legend-dot quiz-dot"></span>QCM</p>
${days.map(([,heading,goal],i)=>`<section class="home-path-section" id="j${i+1}"><div class="section-heading"><div><p class="eyebrow">Jour ${pad(i+1)}</p><h2>${heading}</h2></div><p>${goal}</p></div>
<nav class="path-grid" aria-label="Jour ${i+1}">${chapters.filter(c=>c.day===i+1).map(card).join('\n')}</nav></section>`).join('\n')}
<section class="home-path-section" id="suite"><div class="section-heading"><div><p class="eyebrow">Après le jour 5 · Facultatif</p><h2>Approfondissements</h2></div><p>Choisissez un chapitre selon les besoins du groupe. Les deux sont indépendants et hors évaluation. Pour une séance courte, faites seulement la démonstration.</p></div>
<nav class="path-grid further-grid" aria-label="Approfondissements">${extensions.map(card).join('\n')}</nav></section>
<aside class="project-banner"><div><p class="eyebrow">Projet fil rouge · 5 jalons</p><h2>Suivre les progrès d’une promotion</h2><p>Retrouvez le cahier des charges, les scénarios de validation et la grille de soutenance.</p></div><div class="project-actions"><a class="button primary" href="projet.html">Ouvrir le projet →</a><a class="source-link" href="ressources.html">Exemples et fichiers de départ ↗</a></div></aside>
<aside class="home-tip"><span class="tip-mark">i</span><p>Utilisez les flèches du clavier pour avancer ou activez la lecture continue. Retrouvez les exercices par numéro dans les ressources.</p></aside></main>`))
console.log(decks.length, 'chapitres,',decks.reduce((a,c)=>a+c.items.length,0),'slides')
