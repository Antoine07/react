// Une simulation isolée par figure, en lecture continue comme en mode diapositive.
for (const figure of document.querySelectorAll('[data-diagram]')) {
  const find = (selector) => figure.querySelector(selector)
  const all = (selector) => [...figure.querySelectorAll(selector)]
  const show = (name, value) => {
    for (const field of all('[data-out="' + name + '"]')) field.textContent = value
  }
  const tell = (message) => {
    find('.dg-status').textContent = message
  }
  const mark = (index) =>
    all('.dg-flow > .dg-node').forEach((el, i) =>
      el.classList.toggle('dg-highlight', index === i),
    )
  const kind = figure.dataset.diagram
  const initial = figure.innerHTML
  const scores = { ada: kind === 'props' ? 2 : 0, lin: 0 }
  let count = 2,
    step = 0,
    shared = 0,
    dark = false,
    query = 'SQL',
    calculations = 1,
    renders = 1
  const reset = document.createElement('button')
  reset.type = 'button'
  reset.dataset.do = 'restart'
  reset.textContent = 'Rejouer'
  if (['dom', 'state', 'props', 'memo'].includes(kind))
    figure.insertBefore(reset, find('.dg-status'))
  figure.addEventListener('click', (event) => {
    const button = event.target.closest('button[data-do]')
    if (!button) return
    const action = button.dataset.do
    const name = action === 'ada' ? 'Ada' : 'Lin'
    if (action === 'restart') {
      figure.innerHTML = initial
      figure.insertBefore(reset, find('.dg-status'))
      scores.ada = kind === 'props' ? 2 : 0
      scores.lin = shared = 0
      count = 2
      query = 'SQL'
      dark = false
      renders = calculations = 1
      reset.focus()
      return
    }
    switch (kind) {
      case 'dom':
        if (action === 'add') {
          show('count', ++count)
          tell(
            'count vaut ' +
              count +
              '. Le texte du DOM reste à ' +
              find('[data-out="shown"]').textContent +
              ' jusqu’à la prochaine écriture.',
          )
        } else {
          show('shown', count)
          tell(
            'Le navigateur affiche maintenant ' +
              count +
              '. Un nouveau clic sur « +1 » changera seulement la variable.',
          )
        }
        break
      case 'jsx':
        count = count === 2 ? 3 : 2
        show('n', count)
        tell(
          'Le JSX reste identique. Pour count = ' +
            count +
            ', le nouvel affichage contient le texte « ' +
            count +
            ' ».',
        )
        break
      case 'trees':
        all('.dg-fork').forEach((fork) =>
          [...fork.children].forEach((el, i) => {
            el.classList.toggle('dg-highlight', i === (action === 'ada' ? 0 : 1))
          }),
        )
        all('button').forEach((el) => el.setAttribute('aria-pressed', String(el === button)))
        tell(
          'La carte de ' +
            name +
            ' correspond à une section contenant le prénom, le score et le bouton.',
        )
        break
      case 'props':
        show(action, ++scores[action])
        show('total', scores.ada + scores.lin)
        button.disabled = scores[action] >= 5
        tell(
          'La carte de ' +
            name +
            " appelle increment(). La fonction du parent lance validateExercise('" +
            action +
            "'). La carte reçoit value = " +
            scores[action] +
            ' et le total vaut ' +
            (scores.ada + scores.lin) +
            '.',
        )
        break
      case 'state':
        show('shared', ++shared)
        show(action, ++scores[action])
        if (shared === 5)
          all('.dg-controls button').forEach((el) => {
            el.disabled = true
          })
        tell(
          'Avec le nombre commun, Ada et Lin affichent ' +
            shared +
            '. Avec deux états, Ada affiche ' +
            scores.ada +
            ' et Lin ' +
            scores.lin +
            '.' +
            (shared === 5 ? ' Fin de la comparaison après cinq clics.' : ''),
        )
        break
      case 'render':
        step = (step + 1) % 6
        mark(step - 1)
        show('score', step >= 2 ? 3 : 2)
        show('view', step >= 3 ? 3 : 2)
        show('dom', step >= 4 ? 3 : 2)
        show('screen', step === 5 ? 3 : 2)
        button.textContent = step === 5 ? 'Rejouer' : 'Étape suivante'
        tell(
          [
            'Avant le clic, Ada a deux validations.',
            'Le gestionnaire du clic demande une mise à jour.',
            'React applique la mise à jour au score précédent.',
            'React calcule la vue avec 3. Le DOM contient encore 2.',
            'React écrit 3 dans le DOM. Le navigateur doit encore peindre la page.',
            'Le navigateur affiche 3. Ces étapes sont ralenties pour la démonstration.',
          ][step],
        )
        break
      case 'ref': {
        const card = all('.dg-node')[2]
        let input = find('input')
        if (action === 'focus') {
          input.focus()
          input.setSelectionRange(input.value.length, input.value.length)
          tell(
            'inputRef.current pointe vers ce champ. Le focus change sans demander de nouveau rendu React.',
          )
        } else {
          if (input) input.remove()
          else
            card.insertAdjacentHTML(
              'beforeend',
              '<input aria-label="Prénom de démonstration" value="Ada">',
            )
          card.querySelector('b').textContent = input ? 'Champ retiré' : 'Champ visible'
          find('[data-do="focus"]').disabled = !!input
          button.textContent = input ? 'Réafficher le champ' : 'Retirer le champ'
          all('.dg-node')[1].querySelector('span').textContent = input
            ? 'Aucun champ'
            : '<input>'
          tell(
            input
              ? 'Le champ est retiré. inputRef.current vaut null.'
              : 'React associe la même référence au nouveau champ.',
          )
        }
        break
      }
      case 'effect':
        step = (step + 1) % 4
        mark(step)
        show('active', step === 1 ? 1 : 0)
        button.textContent = ['Démarrer', 'Mettre en pause', 'Démonter', 'Remonter'][step]
        tell(
          [
            'Le composant apparaît en pause. Aucun minuteur ne démarre.',
            'running passe à true. L’effet crée un intervalle.',
            'React nettoie l’ancien effet avant de relancer celui-ci avec running à false.',
            'Le composant disparaît. Il n’y a plus d’intervalle à arrêter.',
          ][step],
        )
        break
      case 'memo':
        if (action === 'theme') dark = !dark
        else {
          query = query === 'SQL' ? 'CSS' : 'SQL'
          calculations++
        }
        show('theme', dark ? 'sombre' : 'clair')
        show('query', query)
        show('all', ++renders)
        show('memo', calculations)
        tell(
          action === 'theme'
            ? 'La recherche reste identique. La version avec useMemo réutilise la liste.'
            : 'La recherche change. Les deux versions recalculent la liste.',
        )
        break
      case 'keys':
        step = 1 - step
        for (const i of [0, 1]) {
          const ada = i === step
          show('pos' + i, ada ? 'Ada' : 'Lin')
          show('id' + i, ada ? 'Ada' : 'Lin')
          show('idnote' + i, ada ? 'À revoir' : 'Sans note')
          all('.dg-column')[1].querySelectorAll('.dg-node')[i].classList.toggle('state', ada)
        }
        tell(
          step
            ? 'Avec la position, la note reste en haut et passe chez Lin. Avec l’identifiant, elle suit Ada.'
            : 'Ada est de nouveau en première position. Le défaut ne se voit plus.',
        )
        break
      case 'context':
        step = 1 - step
        show('mode', step ? '4 restants' : '1 validé')
        show('preference', step ? 'remaining' : 'completed')
        button.textContent = step ? 'Voir les validations' : 'Voir le reste'
        tell('Le score reste à 1. Seul le mode de lecture change dans les deux exemples.')
        break
      case 'store':
        show('ada', action === 'ada' ? '✓' : '○')
        show('lin', action === 'lin' ? '✓' : '○')
        show('selected', action === 'clear' ? 'aucune' : name)
        tell(
          action === 'clear'
            ? 'La sélection est vide. Le bandeau et les cartes reflètent le même choix.'
            : 'Le store mémorise ' +
                name +
                '. Le bandeau lit le prénom et chaque carte vérifie si elle est sélectionnée.',
        )
        break
      case 'cache':
        step = (step + 1) % 4
        mark([-1, 0, 1, 2][step])
        show('server', step === 0 ? 3 : 2)
        show('cached', step === 3 ? 2 : 3)
        show('reads', step === 3 ? 2 : 1)
        button.textContent = [
          'Réserver une place',
          'Invalider le cache',
          'Recevoir la réponse',
          'Rejouer',
        ][step]
        tell(
          [
            'La première lecture fournit trois places.',
            'Le serveur a enregistré la réservation. La page affiche encore la dernière lecture.',
            'La requête est active. Après invalidation, une nouvelle lecture démarre. Les anciennes données restent visibles.',
            'La seconde réponse remplace la copie en cache. La page affiche deux places.',
          ][step],
        )
        break
    }
  })
}
