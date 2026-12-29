import * as ReactDOM from 'react-dom/client'
import React from 'react'
function Card({ track }) {
  const [note, setNote] = React.useState('')
  return <div>
    <label htmlFor={track.id}>{track.title} · annotation</label>
    <input id={track.id} value={note}
      onChange={event => setNote(event.target.value)} />
  </div>
}

function App() {
  const [tracks, setTracks] = React.useState([
    { id: 'brume', title: 'Brume', minutes: 3 },
    { id: 'rivage', title: 'Rivage', minutes: 4 }
  ])
  const [total, setTotal] = React.useState(0)
  React.useEffect(() => {
    setTotal(tracks.reduce((sum, track) => sum + track.minutes, 0))
  }, [tracks])
  return <main>
    <strong>Durée totale · {total} minutes</strong>
    {tracks.map((track, index) =>
      <Card key={index} track={track} />
    )}
    <button onClick={() => setTracks([...tracks].reverse())}>Inverser la liste</button>
  </main>
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />)
