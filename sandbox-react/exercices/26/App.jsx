import { useSearch } from './useSearch.js'
const initialStudents = [{ name: 'Ada' }, { name: 'Lin' }]

export default function App() {
  const { query, setQuery, visibleStudents } = useSearch(initialStudents)
  return <main>
    <label>Groupe A<input value={query} onChange={event => setQuery(event.target.value)} /></label>
    <p>{visibleStudents.map(student => student.name).join(', ')}</p>
    {/* TODO Extraire Group puis afficher deux groupes indépendants. */}
  </main>
}
