const fs = require('node:fs')
const path = require('node:path')
const activities = require('../../sandbox-typescript/activities.json')
const out = path.resolve(__dirname, '../../docs/typescript')
const read = file => fs.readFileSync(path.join(__dirname, file + '.md'), 'utf8')
const groups = [
  ['01', 'Découvrir TypeScript', 'Partir d’une addition inattendue et apprendre à décrire des données.', 1, 4],
  ['02', 'TypeScript dans React', 'Typer les composants, les Hooks et les événements d’un formulaire.', 5, 7],
  ['03', 'Génériques et API', 'Conserver les types et vérifier les données reçues avant de les afficher.', 8, 9],
  ['04', 'Projet JWT et bilan', 'Migrer une application existante, tester le profil privé et vérifier ses acquis.', 10, 10],
  ['05', 'Approfondissements', 'Six chapitres facultatifs à choisir selon les besoins du groupe.', 11, 16]
]
module.exports = ({render, esc, deckBody, quizItems}) => {
  fs.mkdirSync(out, {recursive:true})
  const page = (file, title, body, group) => {
    const back = group ? 'index.html#part'+group : '../index.html'
    const nav = group
      ? '<a class="back-link" href="'+back+'">← Le parcours</a><button class="icon-button" id="fullscreen" title="Plein écran (F)" aria-label="Passer en plein écran">⤢</button>'
      : '<a class="back-link" href="#exercices">Exercices</a><a class="back-link" href="../index.html">Cours React ↗</a>'
    fs.writeFileSync(path.join(out,file+'.html'), `<!doctype html>
<html lang="fr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)} · Le labo TypeScript</title>
${['site','slides','labo','routes'].map(name=>'<link rel="stylesheet" href="../assets/'+name+'.css">').join('\n')}
<link rel="stylesheet" href="typescript.css">
${group ? '<script defer src="../assets/slides.js"></script>':''}
<noscript><style>.slide-card[hidden]{display:block}.deck-toolbar,.card-controls,.qcm-submit{display:none}.print-answer{display:block!important}</style></noscript>
</head><body${group?' class="deck-page"':''}><a class="skip-link" href="#contenu">Aller au contenu</a>
<header class="site-header"><a class="brand" href="index.html"><span class="brand-icon" aria-hidden="true">ts.</span> Le labo TypeScript <span class="brand-course">/ CODA</span></a>
<nav class="header-actions" aria-label="Navigation principale">${nav}</nav></header>
${body}
<footer class="site-footer"><span>Le labo TypeScript / CODA</span><a href="${back}">${group?'Retour au parcours':'Retour au cours React'} ↑</a></footer>
</body></html>`)
  }
  function diagram(_,type,caption,data) {
    const parts = data.split(' | ').map(pair=>{
      const [name,value] = pair.split('~')
      return '<span>'+esc(name)+'<strong>'+esc(value)+'</strong></span>'
    })
    return '<figure class="route-map"><figcaption>'+esc(caption)+'</figcaption><div class="'+(type==='flow'?'route-flow':'route-parts')+'">'+parts.join(type==='flow'?'<i aria-hidden="true">→</i>':'')+'</div></figure>'
  }
  const decks = ['bases','react','suite'].flatMap(file=>read(file).split(/^# /m).slice(1).map(block=>{
    const [head,...sections] = block.split(/^## /m)
    const [slug,title,desc] = head.trim().split(' | ')
    const group = groups.find(([, , ,min,max])=>+slug>=min && +slug<=max)
    const task = activities.find(row=>row.id===slug)
    const items = sections.map(section=>{
      const [title,...lines] = section.trim().split('\n')
      const body = lines.join('\n').replace(/^@(flow|branches) (.+?) \| (.+)$/gm,diagram)
      return { title, html:render(body) }
    })
    items.push({title:'Exercice '+slug+' · '+task.title, html:render(task.task+'\n\n**Essai** — '+task.test),practice:true,level:+slug>10?'Facultatif':'Application'})
    return {slug,title,desc,items,group,ts:true}
  }))
  const quiz = {slug:'qcm',title:'Bilan TypeScript',desc:'Douze questions sur les types, les composants et les données de l’API.',group:groups[3],ts:true,items:quizItems(read('qcm'))}
  decks.splice(10,0,quiz)
  for(const [idx,d] of decks.entries()) {
    const label = d===quiz?'Bilan / TypeScript':(Number(d.slug)>10?'Facultatif':'Chapitre')+' '+d.slug+' / '+d.group[1]
    const next = d===quiz || !decks[idx+1] ? {slug:'index',title:'Retour au parcours'} : decks[idx+1]
    page(d.slug,d.title,deckBody(d,next,label),d.group[0])
  }
  const card = d => `<a class="path-card ${d===quiz?'quiz-card':d.slug==='10'?'problem-card':'course-card'}" href="${d.slug}.html">
<span class="card-top"><span class="step-number">${d===quiz?'Bilan':'Exercice '+d.slug}</span><span class="pill">${d===quiz?'QCM':d.slug==='10'?'Projet':+d.slug>10?'Facultatif':+d.slug>=5 && +d.slug<=7?'React':'TypeScript'}</span></span>
<h3>${d.title}</h3><p>${d.desc}</p><span class="card-bottom">${d.items.length} slides <span>Ouvrir ↗</span></span></a>`
  page('index','TypeScript appliqué à React',`<main class="home" id="contenu">
<section class="hero"><div>
<p class="eyebrow"><span class="status-dot"></span>Après React / 3ᵉ année</p>
<h1>TypeScript<br><span>avec React.</span></h1>
<p class="hero-description">Repérez une erreur dans une addition, typez vos composants et migrez le tableau de bord JWT.</p>
<div class="actions"><a class="button primary" href="01.html">Commencer →</a><a class="button" href="10.html">Projet JWT</a></div>
<p class="hero-note">10 chapitres · 6 approfondissements · 1 QCM</p>
<aside class="install-card" id="installation"><h2>Installation</h2>
<p><a href="sandbox-typescript.zip" download>Télécharger la sandbox TypeScript</a>. Dans le dossier décompressé <code>sandbox-typescript</code>, lancez <code>docker compose up --build</code>.</p>
<p><a href="http://localhost:5180/" target="_blank" rel="noopener">Ouvrir les exercices ↗</a> · Pour vérifier les types, lancez <code>docker compose exec sandbox npm run typecheck</code> dans un autre terminal.</p></aside></div>
<figure class="hero-illustration ts-example"><figcaption class="diagram-heading"><span class="mini-label">Le piège du champ texte</span><span class="pill">01 / Types</span></figcaption>
<div class="flow-step"><div><small>Valeur du champ</small><strong>Le texte « 20 »</strong></div><code>string</code></div>
<div class="flow-connector">↓</div>
<div class="flow-step treatment"><div><small>JavaScript assemble</small><strong>10 + "20"</strong></div><code>"1020"</code></div>
<div class="flow-connector">↓</div>
<div class="flow-step"><div><small>Après conversion</small><strong>10 + Number("20")</strong></div><code>30</code></div>
<p class="diagram-caption">Comment signaler le problème avant d’exécuter le code ?</p></figure></section>
<nav class="path-tabs" aria-label="Parcours">${groups.map(([id],i)=>'<a href="#part'+id+'">'+['Les bases','React','Les données','Projet et bilan','Approfondissements'][i]+'</a>').join('')}<a href="#exercices">Exercices ↗</a></nav>
${groups.map(group=>`<section class="home-path-section" id="part${group[0]}"><div class="section-heading"><div><p class="eyebrow">Partie ${group[0]}</p><h2>${group[1]}</h2></div><p>${group[2]}</p></div><nav class="path-grid" aria-label="${group[1]}">${decks.filter(d=>d.group===group).map(card).join('\n')}</nav></section>`).join('')}
<section class="home-path-section" id="exercices"><div class="section-heading"><h2>Les exercices</h2></div><nav class="ts-tasks" aria-label="Énoncés">${decks.filter(d=>d!==quiz).map(d=>'<a href="'+d.slug+'.html#'+d.items.length+'">'+esc(d.items.at(-1).title)+'</a>').join('')}</nav></section></main>`)
}
