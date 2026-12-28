import { useState } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'

function Preview() {
  const [visible, setVisible] = useState(true)
  return <>
    <button onClick={() => setVisible(!visible)}>
      {visible ? 'Masquer la liste' : 'Afficher la liste'}
    </button>
    {visible && <App />}
  </>
}

createRoot(document.getElementById('root')).render(<Preview />)
