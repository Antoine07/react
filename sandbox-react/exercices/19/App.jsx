import { useState, useEffect } from 'react'
import { Route, Routes, Link, useParams } from 'react-router'
function PostPage({ posts }) {
  const { id } = useParams()
  const post = posts.find(post => post.id === id)
  return <>
    <Link to="/">Retour à la liste</Link>
    {post ? <article><h1>{post.title}</h1><p>{post.body}</p></article>
      : <p>Article introuvable</p>}
  </>
}

async function fetchPosts(signal) {
  const response = await fetch('/exercices/19/posts.json', { signal })
  if (!response.ok) throw new Error('HTTP ' + response.status)
  const list = await response.json()
  if (!Array.isArray(list)) throw new Error('Liste attendue')
  return list
}

export default function App() {
  const [state, setState] = useState({ status: 'loading' })
  useEffect(() => {
    const request = new AbortController()
    fetchPosts(request.signal)
      .then(posts => {
        if (!request.signal.aborted) setState({ status: 'success', posts })
      })
      .catch(() => {
        if (!request.signal.aborted) setState({ status: 'error' })
      })
    return () => request.abort()
  }, [])
  return <main>
    <Routes>
      <Route path="/" element={<ul>
        {(state.posts ?? []).map(post =>
          <li key={post.id}><Link to={'/articles/' + post.id}>{post.title}</Link></li>
        )}
      </ul>} />

      <Route path="/articles/:id" element={<PostPage posts={state.posts ?? []} />} />
      <Route path="*" element={<p>Page introuvable</p>} />
    </Routes>
  </main>
}
