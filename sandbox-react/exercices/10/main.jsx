import * as ReactDOM from 'react-dom/client'
import React from 'react'
function Stopwatch() {
  const [seconds, setSeconds] = React.useState(0)
  const [running, setRunning] = React.useState(false)

  React.useEffect(() => {
    if (!running) return
    const timerId = setInterval(() => {
      setSeconds(previous => previous + 1)
    }, 1000)
    return () => clearInterval(timerId)
  }, [running])

  return <main>
    <p>Temps écoulé · <output>{seconds}</output> s</p>
    <button onClick={() => setRunning(!running)}>
      {running ? 'Pause' : seconds ? 'Reprendre' : 'Démarrer'}
    </button>
  </main>
}

ReactDOM.createRoot(document.getElementById('root')).render(<Stopwatch />)
