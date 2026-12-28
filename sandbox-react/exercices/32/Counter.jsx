export default function Counter({ name, value, increment, pending }) {
  return <article>
    <h2>{name}</h2>
    <output>{value} / 5</output>
    <button disabled={pending || value >= 5} onClick={increment}>
      Valider pour {name}
    </button>
  </article>
}
