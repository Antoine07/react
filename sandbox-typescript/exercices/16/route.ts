import type { Express } from 'express'

export const members = [{ id: 1, name: 'Ada' }, { id: 2, name: 'Lin' }]

export function register(app: Express) {
  app.get('/api/members/:id', (_req, res) => {
    res.status(501).json({ message: 'Route à compléter' })
  })
}
