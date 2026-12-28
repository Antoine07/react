import { create } from 'zustand'

const useSelection = create(set => ({
  selectedName: '',
  selectStudent: name => set({ selectedName: name }),
  clearSelection: () => set({ selectedName: '' })
}))

function StudentCard({ name }) {
  const selected = useSelection(state => state.selectedName === name)
  const selectStudent = useSelection(state => state.selectStudent)
  return <button aria-pressed={selected} onClick={() => selectStudent(name)}>
    {selected ? '✓ ' : ''}{name}
  </button>
}

function Summary() {
  const name = useSelection(state => state.selectedName)
  const clearSelection = useSelection(state => state.clearSelection)
  return <>
    <p role="status">Sélection · {name || 'aucune'}</p>
    <button disabled={!name} onClick={clearSelection}>Effacer la sélection</button>
  </>
}

export default function StudentChoice() {
  return <>
    <StudentCard name="Ada" />
    <StudentCard name="Lin" />
    <Summary />
  </>
}
