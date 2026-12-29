import { createRoot } from 'react-dom/client'

const root = createRoot(document.getElementById('root'))

function Post() {
  return <p>Articles · à créer</p>
}

root.render(<Post />)
