function CounterError({ error }) {
  const extraHook = /#310\b|Rendered more hooks/.test(error.message)
  return (
    <main role="alert">
      <strong>{extraHook ? 'Le nombre de Hooks a changé' : 'Erreur dans le compteur'}</strong>
      <p>{extraHook
        ? 'Avant le clic, Counter appelle useState une fois. Après le clic, il l’appelle deux fois. Quelle ligne a été sautée au premier rendu ?'
        : error.message}</p>
      <button onClick={() => root.render(<Counter />)}>Rejouer</button>
    </main>
  )
}

const root = ReactDOM.createRoot(document.getElementById('root'), {
  onUncaughtError(error) {
    setTimeout(() => root.render(<CounterError error={error} />), 0)
  }
})
root.render(<Counter />)
