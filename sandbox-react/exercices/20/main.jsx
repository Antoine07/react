import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import { BrowserRouter } from 'react-router'

createRoot(document.getElementById('root')).render(<BrowserRouter basename="/exercices/20"><App /></BrowserRouter>)
