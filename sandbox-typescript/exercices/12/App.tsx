const books = [{ id: 1, title: 'Dune' }]
const cities = [{ id: 2, name: 'Lyon', zip: '69001' }]

export default function App() {
  return <p>{books.length} livre · {cities.length} ville</p>
}
