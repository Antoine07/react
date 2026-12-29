function TicketOffice() {
  const [shows, setShows] = React.useState([
    { id: 'jazz', title: 'Jazz', seats: 2 },
    { id: 'rock', title: 'Rock', seats: 1 }
  ])

  function book(id) {
    setShows(shows.map(show =>
      show.id === id ? { ...show, seats: show.seats - 1 } : show
    ))
  }

  return <main>
    {shows.map(show =>
      <section key={show.id}>
        <strong>{show.title}</strong>
        <output>{show.seats}</output>
        <button disabled={show.seats === 0} onClick={() => book(show.id)}>
          {show.seats === 0 ? 'Complet' : 'Réserver'}
        </button>
      </section>
    )}
  </main>
}

ReactDOM.createRoot(document.getElementById('root')).render(<TicketOffice />)
