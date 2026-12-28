import { useState } from 'react'
import { QueryClient, QueryClientProvider, useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { readGroup, validateExercise } from './groupApi.js'

const client = new QueryClient()

function GroupProgress() {
  const [group, setGroup] = useState('A')
  const cache = useQueryClient()
  // TODO 1 · Donner une clé distincte à chaque groupe.
  const key = ['progress']
  const progress = useQuery({
    queryKey: key,
    queryFn: () => readGroup(group),
    staleTime: 60000,
    refetchOnWindowFocus: false
  })
  const validation = useMutation({
    mutationFn: validateExercise,
    // TODO 2 · Après le succès, invalider seulement le groupe enregistré.
    onSuccess: () => cache.invalidateQueries({ queryKey: ['total'] })
  })

  const busy = validation.isPending || progress.isFetching
  return <>
    <nav aria-label="Groupes">
      {['A', 'B'].map(id =>
        <button key={id} disabled={busy || id === group}
          onClick={() => setGroup(id)}>Groupe {id}</button>
      )}
    </nav>
    <strong>Groupe demandé · {group}</strong>
    {progress.isPending ? <p>Chargement…</p> : progress.isError ?
      <button onClick={() => progress.refetch()}>Réessayer</button> : <>
        <p role="status">{progress.data.name} · {progress.data.completed} / 5 · Lecture n° {progress.data.read}</p>
        <button disabled={busy || progress.data.completed >= 5}
          onClick={() => validation.mutate(group)}>
          {validation.isPending ? 'Validation…' : 'Valider un exercice'}
        </button>
      </>}
    {validation.isError && <p role="alert">La validation a échoué.</p>}
  </>
}

export default function Groups() {
  return <QueryClientProvider client={client}><GroupProgress /></QueryClientProvider>
}
