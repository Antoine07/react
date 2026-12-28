import * as ReactDOM from 'react-dom/client'
import React from 'react'
const root = ReactDOM.createRoot(document.getElementById('root'))
const h = React.createElement
let count = 0
function increment() {
  count += 1
  renderCounter()
}
function renderCounter() {
  root.render(h('section', null,
    h('output', null, count),
    h('button', { onClick: increment, disabled: count >= 5 }, '+1')
  ))
}
renderCounter()
