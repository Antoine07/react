// Schémas autonomes. Le HTML garde une lecture complète à l’impression.
const node = (label, text, tone = '') =>
  `<div class="dg-node ${tone}"><b>${label}</b>${text ? '<span>' + text + '</span>' : ''}</div>`
const branch = (a, b, arrows = false) =>
  `<div class="dg-fork${arrows ? ' dg-down' : ''}"><div>${a}</div><div>${b}</div></div>`
const button = (action, label, aria = '') =>
  `<button type="button" data-do="${action}"${aria ? ' aria-label="' + aria + '"' : ''}>${label}</button>`
const controls = (...items) => `<div class="dg-controls">${items.join('')}</div>`
const row = (...items) => `<div class="dg-row">${items.join('')}</div>`
const column = (label, content) =>
  `<div class="dg-column"><span class="dg-label">${label}</span>${content}</div>`
const value = (key, n) => `<strong data-out="${key}">${n}</strong>`
const tree = (top, a, b, arrows) => `<div class="dg-tree">${top}${branch(a, b, arrows)}</div>`
const link =
  '<svg class="dg-link" width="32" height="22" aria-hidden="true" viewBox="0 0 32 22"><path d="M3 11H28M21 4L28 11L21 18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>'
const flow = (...nodes) => `<div class="dg-flow">${nodes.join(link)}</div>`
const data = (id, name, score) =>
  node(
    'Counter',
    `<span class="dg-code">name = "${name}"<br>value = ${value(id, score)}<br>increment = fonction</span>`,
    'component',
  ) + controls(button(id, '+1 pour ' + name))
const section = (name, score) =>
  node('&lt;section&gt;', '', 'dom') +
  `<ul class="dg-leaves"><li>strong <b>${name}</b></li><li>output <b>${score}</b></li><li>button <b>+1</b></li></ul>`
const score = (name, amount) => node('Counter · ' + name, amount, 'component')
const notes = (kind) =>
  ['Ada', 'Lin']
    .map((name, i) =>
      node(
        value(kind + i, name),
        value(kind + 'note' + i, i ? 'Sans note' : 'À revoir'),
        i ? '' : 'state',
      ),
    )
    .join('')
const diagrams = {
  dom: [
    'Pourquoi la page affiche-t-elle encore 0 ?',
    row(
      column('Mémoire JavaScript', node('count', value('count', 2), 'state')),
      column(
        'Extrait du DOM',
        tree(
          node('&lt;body&gt;', '', 'dom'),
          node('&lt;output&gt;', value('shown', '0'), 'dom'),
          node('&lt;button&gt;', '+1', 'dom'),
        ),
      ),
    ) +
      controls(
        'À l’écran',
        value('shown', 0),
        button('add', '+1'),
        button('write', 'output.textContent = count'),
      ),
    'Après deux clics, la variable vaut 2. Mettez le texte à jour, puis cliquez encore sur « +1 ».',
  ],
  jsx: [
    'Une valeur, trois représentations',
    flow(
      node('JSX', '&lt;output&gt;{count}&lt;/output&gt;', 'component'),
      node('Description React', 'type · output<br>enfant · ' + value('n', 2), 'props'),
      node('DOM', '&lt;output&gt;' + value('n', 2) + '&lt;/output&gt;', 'dom'),
    ) + controls(button('change', 'Changer count'), 'count = ' + value('n', 2)),
    'Au rendu, React lit le nombre entre accolades. Le navigateur affiche ce nombre.',
  ],
  trees: [
    'Où retrouve-t-on les deux cartes ?',
    row(
      column(
        'Composants React',
        tree(node('App', '', 'component'), score('Ada', '2 / 5'), score('Lin', '0 / 5')),
      ),
      column(
        'Éléments du DOM',
        tree(node('div#root', '', 'dom'), section('Ada', 2), section('Lin', 0)),
      ),
    ) + controls(button('ada', 'Repérer Ada'), button('lin', 'Repérer Lin')),
    'Ici, App affiche deux Counter. Chaque Counter produit une section dans la page.',
  ],
  props: [
    'Les props descendent du parent vers les cartes',
    tree(
      node(
        'App · état de la classe',
        'Ada ' +
          value('ada', 2) +
          ' · Lin ' +
          value('lin', 0) +
          ' · Total ' +
          value('total', 2),
        'state',
      ),
      data('ada', 'Ada', 2),
      data('lin', 'Lin', 0),
      true,
    ),
    'Cliquez pour Lin. Sa carte appelle la fonction reçue. App met à jour le score et fournit les nouvelles props.',
  ],
  state: [
    'Le même clic avec deux organisations de l’état',
    row(
      column(
        'Un nombre commun',
        tree(
          node('count', value('shared', 0), 'state'),
          score('Ada', value('shared', 0)),
          score('Lin', value('shared', 0)),
          true,
        ),
      ),
      column(
        'Un état par carte',
        row(
          score('Ada', 'count = ' + value('ada', 0)),
          score('Lin', 'count = ' + value('lin', 0)),
        ),
      ),
    ) + controls(button('ada', '+1 pour Ada'), button('lin', '+1 pour Lin')),
    'Cliquez pour Ada. Observez le score de Lin dans chaque version.',
  ],
  render: [
    'À quel moment voit-on le 3 ?',
    flow(
      node('1 · Clic', '+1 pour Ada', 'event'),
      node('2 · État', 'Score · ' + value('score', 2), 'state'),
      node('3 · Rendu', 'Vue · ' + value('view', 2), 'component'),
      node('4 · Commit', 'DOM · ' + value('dom', 2), 'dom'),
      node('5 · Écran', 'Affiché · ' + value('screen', 2), 'dom'),
    ) + controls(button('step', 'Étape suivante')),
    'Avant le clic, le DOM contient 2 et l’écran affiche 2. Avancez étape par étape.',
  ],
  ref: [
    'Quel champ la référence désigne-t-elle ?',
    flow(
      node('useRef', 'inputRef.current', 'state'),
      node('Élément du DOM', '&lt;input&gt;', 'dom'),
      node('Champ visible', '<input aria-label="Prénom de démonstration" value="Ada">', 'dom'),
    ) + controls(button('focus', 'Placer le curseur'), button('toggle', 'Retirer le champ')),
    'Donnez le focus au champ puis retirez-le. Le composant reste présent.',
  ],
  effect: [
    'Quand le minuteur fonctionne-t-il ?',
    flow(
      node('Montage', 'running = false', 'component'),
      node('Démarrage', '1 intervalle', 'event'),
      node('Pause', 'Nettoyage', 'event'),
      node('Démontage', '0 intervalle', 'dom'),
    ) + controls(button('step', 'Démarrer'), 'Intervalles actifs · ' + value('active', 0)),
    'Au montage, l’effet voit que running vaut false. Il ne lance rien.',
  ],
  memo: [
    'Quel changement oblige à refaire le tri ?',
    node(
      'Catalogue',
      'Recherche · ' + value('query', 'SQL') + ' &nbsp; Thème · ' + value('theme', 'clair'),
      'state',
    ) +
      branch(
        node('Sans useMemo', 'Tris · ' + value('all', 1), 'component'),
        node('Avec useMemo', 'Tris · ' + value('memo', 1), 'component'),
        true,
      ) +
      controls(button('theme', 'Changer le thème'), button('query', 'Changer la recherche')),
    'Simulation d’un rendu par action. Le tri dépend uniquement de la recherche.',
  ],
  keys: [
    'À qui appartient la note « À revoir » ?',
    row(column('Clé = position', notes('pos')), column('Clé = identifiant', notes('id'))) +
      controls(button('sort', 'Inverser les cartes')),
    'La note a été écrite pour Ada. Inversez les cartes et regardez le nom au-dessus de la note.',
  ],
  context: [
    'Qui reçoit le mode d’affichage ?',
    row(
      column(
        'Par les props',
        node('App', 'mode', 'component') +
          '<div class="dg-pass">↓ prop</div>' +
          node('Liste', 'transmet mode', 'props') +
          '<div class="dg-pass">↓ prop</div>' +
          node('Carte', 'Ada · ' + value('mode', '1 validé'), 'component'),
      ),
      column(
        'Par le contexte',
        '<div class="dg-provider"><b>DisplayContext.Provider</b><div class="dg-pass">mode · ' +
          value('preference', 'completed') +
          '</div>' +
          node('Liste', 'affiche la carte', 'component') +
          '<div class="dg-pass">useContext ↓</div>' +
          node('Carte', 'Ada · ' + value('mode', '1 validé'), 'component') +
          '</div>',
      ),
    ) + controls(button('mode', 'Voir le reste')),
    'Ada a validé un exercice sur cinq. Dans la vue de droite, la carte lit le contexte fourni par son ancêtre.',
  ],
  store: [
    'Une sélection partagée dans Zustand',
    tree(
      node('Store', 'selectedName · ' + value('selected', 'aucune'), 'state'),
      node(
        'Cartes',
        'Ada ' + value('ada', '○') + ' &nbsp; Lin ' + value('lin', '○'),
        'component',
      ),
      node('Bandeau', value('selected', 'aucune'), 'component'),
    ) +
      controls(
        button('ada', 'Choisir Ada'),
        button('lin', 'Choisir Lin'),
        button('clear', 'Effacer'),
      ),
    'Les traits représentent les abonnements. Les cartes et le bandeau consultent le même store.',
  ],
  cache: [
    'Comment la page apprend-elle qu’une place a été réservée ?',
    flow(
      node('Serveur', 'Places · ' + value('server', 3), 'event'),
      node('Cache', 'Places · ' + value('cached', 3), 'state'),
      node('Composant', 'Places · ' + value('cached', 3), 'component'),
    ) + controls(button('step', 'Réserver une place'), 'Lectures · ' + value('reads', 1)),
    'Première lecture. Le cache reçoit trois places et la page les affiche.',
  ],
}
module.exports = (id) => {
  if (!Object.hasOwn(diagrams, id)) throw Error('Schéma inconnu · ' + id)
  const [title, content, caption] = diagrams[id]
  return `<figure class="dg" data-diagram="${id}"><figcaption>${title}</figcaption>${content}<div class="dg-status" role="status">${caption}</div></figure>`
}
