import { useState } from 'react'
import { QueryClient, QueryClientProvider, useQuery } from '@tanstack/react-query'

const client = new QueryClient()
let reads = 0

async function fetchStudents() {
  reads += 1
  await new Promise(resolve => setTimeout(resolve, 400))
  return { names: ['Ada', 'Lin'], read: reads }
}

function StudentList() {
  const { data, isPending, isError, isFetching, refetch } = useQuery({
    queryKey: ['students'],
    queryFn: fetchStudents,
    staleTime: 60000,
    refetchOnWindowFocus: false
  })
  if (isPending) return <p role="status">Chargement…</p>
  if (isError) return <button onClick={() => refetch()}>Réessayer</button>
  return <>
    <p>{data.names.join(' · ')}</p>
    <p role="status">Lecture n° {data.read}</p>
    <button disabled={isFetching} onClick={() => refetch()}>
      {isFetching ? 'Actualisation…' : 'Actualiser'}
    </button>
  </>
}

export default function Cache() {
  const [visible, setVisible] = useState(true)
  return <QueryClientProvider client={client}>
    <button onClick={() => setVisible(!visible)}>
      {visible ? 'Masquer la liste' : 'Afficher la liste'}
    </button>
    {visible && <StudentList />}
  </QueryClientProvider>
}
