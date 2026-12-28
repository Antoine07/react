function reducer(state, action) {
  switch (action.type) {
    case 'saving':
      return { ...state, pending: true }
    case 'quantityConfirmed':
      // TODO La confirmation fait disparaître les lignes du panier.
      return { pending: false }
    default:
      throw new Error('Action inconnue')
  }
}

const notebooks = { id: 'notebook', name: 'Carnet', quantity: 2 }
const pens = { id: 'pen', name: 'Stylo', quantity: 1 }
const state = { status: 'success', pending: true, items: [notebooks, pens] }
const action = { type: 'quantityConfirmed', item: { ...pens, quantity: 3 } }
const nextState = reducer(state, action)

console.log('Panier après confirmation', nextState)
console.log('Statut et fin d’attente', nextState.status === 'success' && nextState.pending === false)
console.log('Carnets inchangés', nextState.items?.[0] === notebooks && notebooks.quantity === 2)
console.log('Nouvelle quantité de stylos', nextState.items?.[1]?.quantity === 3)
console.log('Ancien panier intact', state.items[1] === pens && pens.quantity === 1 && state.pending === true)
