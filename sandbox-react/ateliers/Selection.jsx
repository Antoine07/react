import { memo, useCallback, useState } from 'react'

const StudentCard = memo(function StudentCard({ name, onSelect }) {
  console.count('Rendu de ' + name)
  return <button onClick={() => onSelect(name)}>Choisir {name}</button>
})

export default function Selection() {
  const [selected, setSelected] = useState('')
  const [showHelp, setShowHelp] = useState(false)
  const selectStudent = name => setSelected(name)

  return <>
    <button onClick={() => setShowHelp(!showHelp)}>Afficher ou masquer l’aide</button>
    {showHelp && <p>Choisissez une personne dans la liste.</p>}
    <div>
      <StudentCard name="Ada" onSelect={selectStudent} />
      <StudentCard name="Lin" onSelect={selectStudent} />
    </div>
    <p role="status">Sélection · {selected || 'aucune'}</p>
  </>
}
