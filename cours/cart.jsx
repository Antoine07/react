function cartReducer(quantity, action) {
  switch (action.type) {
    case 'add': return quantity + 1
    case 'remove': return Math.max(0, quantity - 1)
    case 'empty': return 0
    default: throw new Error('Action inconnue')
  }
}

function Cart() {
  const [quantity, dispatch] = React.useReducer(cartReducer, 0)
  return (
    <main>
      <strong>Carnets à 3 €</strong>
      <p>Quantité · <output>{quantity}</output></p>
      <p>Total · <output>{quantity * 3} €</output></p>
      <div>
        <button onClick={() => dispatch({ type: 'add' })}>Ajouter</button>
        <button onClick={() => dispatch({ type: 'remove' })}>Retirer</button>
        <button onClick={() => dispatch({ type: 'empty' })}>Vider</button>
      </div>
    </main>
  )
}

ReactDOM.createRoot(document.getElementById('root')).render(<Cart />)
