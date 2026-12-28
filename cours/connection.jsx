function ConnectionCounter() {
  const [listening, setListening] = React.useState(true)
  const [count, setCount] = React.useState(0)

  React.useEffect(() => {
    if (!listening) return

    function handleOnline() {
      setCount(previous => previous + 1)
    }

    window.addEventListener('online', handleOnline)
    return () => window.removeEventListener('online', handleOnline)
  }, [listening])

  function simulateConnection() {
    window.dispatchEvent(new Event('online'))
  }

  return (
    <main>
      <p>Reconnexions comptées · <output>{count}</output></p>
      <button onClick={simulateConnection}>Simuler une reconnexion</button>
      <button onClick={() => setListening(!listening)}>
        {listening ? 'Arrêter l’écoute' : 'Reprendre l’écoute'}
      </button>
    </main>
  )
}

ReactDOM.createRoot(document.getElementById('root')).render(<ConnectionCounter />)
