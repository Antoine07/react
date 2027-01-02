import express from 'express'

// Bonus uniquement. Vite monte cette application sous /api/monty.
export const montyApi = express()

montyApi.get('/:rounds', (req, res) => {
  res.status(501).json({ message: 'Simulation à programmer' })
})
