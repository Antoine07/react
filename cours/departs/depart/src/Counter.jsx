import { useState } from 'react'

export default function Counter({ name }) {
  const [count, setCount] = useState(0)
  return <article>
    <strong>{name}</strong>
    <output>{count}</output>
    <button disabled={count >= 5} onClick={() => setCount(previousCount => previousCount + 1)}>+1</button>
  </article>
}
