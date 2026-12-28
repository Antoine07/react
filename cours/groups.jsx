// Le délai simule la réponse du serveur.
const groups = {
  A: { delay: 2200, name: 'Ada' },
  B: { delay: 350, name: 'Lin' }
}

function Group() {
  const [group, setGroup] = React.useState(null)
  const [student, setStudent] = React.useState('')

  React.useEffect(() => {
    if (!group) return
    const { delay, name } = groups[group]
    const timerId = setTimeout(() => setStudent(name), delay)
    return () => clearTimeout(timerId)
  }, [group])

  function selectGroup(id) {
    setStudent('')
    setGroup(id)
  }

  return (
    <main>
      <div>
        <button disabled={group === 'A'} onClick={() => selectGroup('A')}>Groupe A · lent</button>
        <button disabled={group === 'B'} onClick={() => selectGroup('B')}>Groupe B · rapide</button>
      </div>
      <p>Groupe demandé · <output>{group || 'aucun'}</output></p>
      <p role="status">{!group ? 'Choisissez un groupe' : student || 'Chargement…'}</p>
    </main>
  )
}

ReactDOM.createRoot(document.getElementById('root')).render(<Group />)
