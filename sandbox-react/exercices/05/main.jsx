import * as ReactDOM from 'react-dom/client'
import React from 'react'
function Counter({ name }) {
  const [count, setCount] = React.useState(0)
  return (
    <section>
      <strong>{name}</strong>
      <output>{count}</output>
      <button onClick={() => setCount(previousCount => previousCount + 1)}
              disabled={count >= 5}>+1</button>
    </section>
  )
}
const root = ReactDOM.createRoot(document.getElementById('root'))
root.render(<>
  <Counter name="Ada" />
  <Counter name="Lin" />
</>)
