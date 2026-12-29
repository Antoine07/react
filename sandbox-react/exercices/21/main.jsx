import { createRoot } from 'react-dom/client'
import { useState } from 'react'

function Post({ title }) {
  const [favorite, setFavorite] = useState(false)
  return <article>
    <h2>{title}</h2>
    <button aria-pressed={favorite} onClick={() => setFavorite(!favorite)}>
      {favorite ? 'Retirer des favoris' : 'Ajouter aux favoris'}
    </button>
  </article>
}

function Blog() {
  return <main>
    <Post title="Le marché du port" />
    <Post title="Une balade à vélo" />
  </main>
}

createRoot(document.getElementById('root')).render(<Blog />)
