import express from 'express'

// Prolongement facultatif. Vite monte cette application sous /api/amis.
export const friendsApi = express()

friendsApi.get('/:number', (req, res) => {
  res.status(501).json({ message: 'Calcul à programmer' })
})
