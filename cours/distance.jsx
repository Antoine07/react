function Distance() {
  const [meters, setMeters] = React.useState('2')
  const centimeters = meters === '' ? '' : Number(meters) * 100

  return <main>
    <label htmlFor="meters">Mètres</label>
    <input id="meters" type="number" value={meters}
      onChange={event => setMeters(event.target.value)} />
    <output>{centimeters} cm</output>
    <button onClick={() => setMeters('')}>Effacer</button>
  </main>
}

ReactDOM.createRoot(document.getElementById('root')).render(<Distance />)
