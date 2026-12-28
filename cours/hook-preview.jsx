// L’éditeur ne montre que Counter. Cette limite d’erreur reste dans l’aperçu.
class CounterPreview extends React.Component {
  state = { error: null }

  static getDerivedStateFromError(error) {
    return { error }
  }

  render() {
    const { error } = this.state
    if (!error) return <Counter />
    const extraHook = /#310\b|Rendered more hooks/.test(error.message)
    return (
      <main role="alert">
        <strong>{extraHook ? 'Le nombre de Hooks a changé' : 'Erreur dans le compteur'}</strong>
        <p>{extraHook
          ? 'Avant le clic, Counter appelle useState une fois. Après le clic, il l’appelle deux fois. Quelle ligne a été sautée au premier rendu ?'
          : error.message}</p>
        <button onClick={() => this.setState({ error: null })}>Rejouer</button>
      </main>
    )
  }
}

ReactDOM.createRoot(document.getElementById('root')).render(<CounterPreview />)
