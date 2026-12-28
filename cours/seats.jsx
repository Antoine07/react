// Le système de réservation fonctionne en dehors de React.
let seats = 2
const events = new EventTarget()

function reserveSeat() {
  if (seats === 0) return
  seats -= 1
  events.dispatchEvent(new Event('change'))
}

function getSnapshot() {
  return seats
}

function subscribe(notify) {
  events.addEventListener('change', notify)
  return () => events.removeEventListener('change', notify)
}

// React lit la valeur et s’abonne aux changements.
function useSeats() {
  const available = React.useSyncExternalStore(subscribe, getSnapshot)
  React.useDebugValue(available)
  return available
}

function Workshop() {
  const available = useSeats()
  return <main>
    <p>Places disponibles <output>{available}</output></p>
    <button disabled={available === 0} onClick={reserveSeat}>
      {available === 0 ? 'Complet' : 'Réserver une place'}
    </button>
  </main>
}

ReactDOM.createRoot(document.getElementById('root')).render(<Workshop />)
