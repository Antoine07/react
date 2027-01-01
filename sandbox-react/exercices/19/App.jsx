import { useState, useEffect } from 'react'
import { createRootRoute, createRoute, Link } from '@tanstack/react-router'

function PostPage({ posts, articleId }) {
  const post = posts.find(post => post.id === articleId)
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

function App({ articleId }) {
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
  const posts = state.posts ?? []
  if (articleId) return <PostPage posts={posts} articleId={articleId} />

  return <ul>{posts.map(post =>
    <li key={post.id}>
      <Link to="/articles/$articleId" params={{ articleId: post.id }}>{post.title}</Link>
    </li>
  )}</ul>
}

function Article() {
  const { articleId } = articleRoute.useParams()
  return <App articleId={articleId} />
}

const rootRoute = createRootRoute()
const listRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/',
  component: App
})
const articleRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/articles/$articleId',
  component: Article
})

export const routeTree = rootRoute.addChildren([listRoute, articleRoute])
