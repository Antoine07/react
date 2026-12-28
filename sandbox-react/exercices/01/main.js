let count = 0
const button = document.querySelector('button')
const output = document.querySelector('output')
function renderCounter() {
  output.textContent = count
  button.disabled = count >= 5
}
button.addEventListener('click', () => {
  count += 1
  renderCounter()
})
renderCounter()
