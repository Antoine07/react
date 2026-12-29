function Clock() {
  const [now, setNow] = React.useState(() => new Date())

  React.useEffect(() => {
    const timerId = setInterval(() => setNow(new Date()), 1000)
    return () => clearInterval(timerId)
  }, [])

  return <output>{now.toLocaleTimeString('fr-FR')}</output>
}

function App() {
  const [visible, setVisible] = React.useState(true)
  return <main>
    {visible && <Clock />}
    <button onClick={() => setVisible(!visible)}>
      {visible ? 'Masquer' : 'Afficher'}
    </button>
  </main>
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />)
