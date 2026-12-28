import { QueryClient, QueryClientProvider, useMutation, useQuery, useQueryClient } from '@tanstack/react-query'

const client = new QueryClient()
let places = 3
let reads = 0
const wait = () => new Promise(resolve => setTimeout(resolve, 450))

async function readPlaces() {
  await wait()
  return { places, read: ++reads }
}

async function bookPlace(simulateFailure) {
  await wait()
  if (simulateFailure) throw new Error('Réservation refusée')
  if (places === 0) throw new Error('Atelier complet')
  places -= 1
}

function Workshop() {
  const cache = useQueryClient()
  const list = useQuery({
    queryKey: ['places'],
    queryFn: readPlaces,
    staleTime: 60000,
    refetchOnWindowFocus: false
  })
  const booking = useMutation({
    mutationFn: bookPlace,
    onSuccess: () => cache.invalidateQueries({ queryKey: ['places'] })
  })

  if (list.isPending) return <p role="status">Lecture en cours…</p>
  if (list.isError) return <button onClick={() => list.refetch()}>Réessayer</button>
  const busy = booking.isPending || list.isFetching
  return <>
    <p role="status">Places libres · {list.data.places} · Lecture n° {list.data.read}</p>
    <p>{list.isFetching ? 'Relecture…' : booking.isPending ? 'Enregistrement…' : 'Atelier React'}</p>
    <button disabled={busy || !list.data.places} onClick={() => booking.mutate(false)}>Réserver</button>
    <button disabled={busy} onClick={() => booking.mutate(true)}>Simuler un refus</button>
    {booking.isError && <p role="alert">{booking.error.message}</p>}
  </>
}

export default function Bookings() {
  return <QueryClientProvider client={client}><Workshop /></QueryClientProvider>
}
