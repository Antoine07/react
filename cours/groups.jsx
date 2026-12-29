// Le délai simule la réponse du serveur.
const posts = {
  port: { delay: 2200, title: 'Le marché du port' },
  velo: { delay: 350, title: 'Une balade à vélo' }
}

function Post() {
  const [postId, setPostId] = React.useState(null)
  const [title, setTitle] = React.useState('')

  React.useEffect(() => {
    if (!postId) return
    const { delay, title } = posts[postId]
    const timerId = setTimeout(() => setTitle(title), delay)
    return () => clearTimeout(timerId)
  }, [postId])

  function selectPost(id) {
    setTitle('')
    setPostId(id)
  }

  return (
    <main>
      <div>
        <button disabled={postId === 'port'} onClick={() => selectPost('port')}>Port · lent</button>
        <button disabled={postId === 'velo'} onClick={() => selectPost('velo')}>Vélo · rapide</button>
      </div>
      <p>Article demandé · <output>{postId || 'aucun'}</output></p>
      <p role="status">{!postId ? 'Choisissez un article' : title || 'Chargement…'}</p>
    </main>
  )
}

ReactDOM.createRoot(document.getElementById('root')).render(<Post />)
