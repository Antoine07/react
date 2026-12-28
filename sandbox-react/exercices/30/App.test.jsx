import { afterEach, expect, test, vi } from 'vitest'
import { cleanup, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import App from './App.jsx'

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})

function setup() {
  const request = vi.fn().mockResolvedValue({
    ok: true,
    json: async () => [
      { id: 'ada', name: 'Ada', completed: 2 },
      { id: 'lin', name: 'Lin', completed: 0 }
    ]
  })
  vi.stubGlobal('fetch', request)
  return userEvent.setup()
}

test('la recherche reste active après une validation et Ada garde son score', async () => {
  const user = setup()
  render(<App />)
  await screen.findByText('Ada · 2 / 5')
  const input = screen.getByLabelText('Chercher un étudiant')
  await user.type(input, 'lin')
  expect(screen.queryByText(/Ada/)).toBeNull()
  await user.click(screen.getByRole('button', { name: 'Valider pour Lin' }))
  expect(input.value).toBe('lin')
  expect(screen.getByText('Lin · 1 / 5')).toBeTruthy()
  await user.clear(input)
  expect(screen.getByText('Ada · 2 / 5')).toBeTruthy()
})

test('après un échec, on peut relancer la lecture et valider jusqu’à cinq', async () => {
  const user = setup()
  fetch.mockResolvedValueOnce({ ok: false })
  render(<App />)
  await user.click(await screen.findByText('Réessayer'))
  const button = await screen.findByText('Valider pour Ada')
  for (let i = 0; i < 4; i++) await user.click(button)
  expect(screen.getByText('Ada · 5 / 5')).toBeTruthy()
  expect(screen.queryByRole('alert')).toBeNull()
})
