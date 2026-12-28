import * as ReactDOM from 'react-dom/client'
const root = ReactDOM.createRoot(document.getElementById('root'))
let count = 0
function increment() {
  count += 1
  renderCounter()
}
function renderCounter() {
  root.render(
    <section>
      <output>{count}</output>
      <button onClick={increment} disabled={count >= 5}>+1</button>
    </section>
  )
}
renderCounter()
