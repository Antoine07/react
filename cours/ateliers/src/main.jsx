import { createRoot } from 'react-dom/client'
import Controlled from './Controlled.jsx'
import Manual from './Manual.jsx'
import Validation from './Validation.jsx'
import Registration from './Registration.jsx'
import Selection from './Selection.jsx'
import Cache from './Cache.jsx'
import StudentChoice from './StudentChoice.jsx'
import Bookings from './Bookings.jsx'
import Favorites from './Favorites.jsx'
import Groups from './Groups.jsx'
import './style.css'

const demos = [
  ['controlled', 'Saisie', Controlled],
  ['manual', 'Validation manuelle', Manual],
  ['schema', 'Zod', Validation],
  ['registration', 'React Hook Form', Registration],
  ['selection', 'useCallback', Selection],
  ['cache', 'TanStack Query', Cache],
  ['choice', 'Zustand · Sélection', StudentChoice],
  ['booking', 'TanStack Query · Réservation', Bookings],
  ['favorites', '35 · Favoris', Favorites],
  ['groups', '36 · Groupes', Groups]
]

function App() {
  const id = new URLSearchParams(location.search).get('demo')
  const [current, title, Demo] = demos.find(([key]) => key === id) || demos[0]
  return <main>
    {window.self === window.top && <nav aria-label="Ateliers">
      {demos.map(([key, label]) => <a key={key} href={'?demo=' + key}
        aria-current={key === current ? 'page' : undefined}>{label}</a>)}
    </nav>}
    <h1>{title}</h1>
    {window.self === window.top && current === 'choice' &&
      <p>Choisissez Ada, puis Lin. Effacez la sélection. Comment évoluent la coche et le bandeau à chaque clic ?</p>}
    {window.self === window.top && current === 'booking' &&
      <p>Réservez une place, attendez la relecture puis simulez un refus. Comparez le nombre de places et le numéro de lecture après chaque action.</p>}
    <Demo />
  </main>
}

createRoot(document.getElementById('root')).render(<App />)
