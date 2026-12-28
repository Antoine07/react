import { memo, useCallback, useState } from 'react'

const ContactCard = memo(function ContactCard({ name, onSelect }) {
  console.count('Rendu de ' + name)
  return <button onClick={() => onSelect(name)}>Choisir {name}</button>
})

export default function Selection() {
  const [selected, setSelected] = useState('')
  const [showHelp, setShowHelp] = useState(false)
  const selectContact = name => setSelected(name)

  return <>
    <button onClick={() => setShowHelp(!showHelp)}>Afficher ou masquer l’aide</button>
    {showHelp && <p>Choisissez un contact dans la liste.</p>}
    <div>
      <ContactCard name="Ada" onSelect={selectContact} />
      <ContactCard name="Lin" onSelect={selectContact} />
    </div>
    <p role="status">Sélection · {selected || 'aucune'}</p>
  </>
}
