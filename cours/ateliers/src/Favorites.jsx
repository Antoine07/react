import { useState } from 'react'
import { create } from 'zustand'

const students = [
  { id: 'ada', name: 'Ada' },
  { id: 'lin', name: 'Lin' }
]

const useFavorites = create(set => ({
  ids: [],
  toggleFavorite: id => set(state => ({
    // TODO 1 · Un second clic doit retirer cet identifiant.
    ids: [...state.ids, id]
  }))
}))

function Navigation({ onChange }) {
  // TODO 2 · Abonnez la navigation au nombre de favoris.
  const count = 0
  return <nav aria-label="Vues">
    <button onClick={() => onChange(false)}>Classe</button>
    <button onClick={() => onChange(true)}>Favoris ({count})</button>
  </nav>
}

function StudentCard({ student }) {
  // TODO 3 · Sélectionnez le booléen correspondant à cette carte.
  const favorite = false
  const toggleFavorite = useFavorites(state => state.toggleFavorite)
  return <p>
    <button onClick={() => toggleFavorite(student.id)}>
      {favorite ? 'Retirer' : 'Ajouter'} {student.name}
    </button>
  </p>
}

export default function Favorites() {
  const [favoritesOnly, setFavoritesOnly] = useState(false)
  const ids = useFavorites(state => state.ids)
  const visible = favoritesOnly
    ? students.filter(student => ids.includes(student.id))
    : students

  return <>
    <Navigation onChange={setFavoritesOnly} />
    <strong>{favoritesOnly ? 'Mes favoris' : 'Toute la classe'}</strong>
    {!visible.length && <p role="status">Aucun favori</p>}
    {visible.map(student => <StudentCard key={student.id} student={student} />)}
  </>
}
