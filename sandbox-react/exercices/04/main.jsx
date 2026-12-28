import * as ReactDOM from 'react-dom/client'
const root = ReactDOM.createRoot(document.getElementById('root'))
let count = 0
function Counter({ name, value, increment }) {
  return (
    <section>
      <strong>{name}</strong>
      <output>{value}</output>
      <button onClick={increment} disabled={value >= 5}>+1</button>
    </section>
  )
}
function increment() {
  count += 1
  renderCounter()
}
function renderCounter() {
  root.render(<>
    <Counter name="Ada" value={count} increment={increment} />
    <Counter name="Lin" value={count} increment={increment} />
  </>)
}
renderCounter()
