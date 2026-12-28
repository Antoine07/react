import { afterEach, expect, test } from 'vitest'
import { cleanup, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import StudentChoice from './StudentChoice.jsx'
import Bookings from './Bookings.jsx'

afterEach(cleanup)

test('les cartes et le bandeau partagent la sélection et son effacement', async () => {
  const user = userEvent.setup()
  render(<StudentChoice />)
  const ada = screen.getByRole('button', { name: 'Ada' })
  const lin = screen.getByRole('button', { name: 'Lin' })
  await user.click(ada)
  screen.getByText('Sélection · Ada')
  await user.click(lin)
  screen.getByText('Sélection · Lin')
  expect(ada.getAttribute('aria-pressed')).toBe('false')
  expect(lin.getAttribute('aria-pressed')).toBe('true')
  await user.click(screen.getByText('Effacer la sélection'))
  screen.getByText('Sélection · aucune')
  expect(lin.getAttribute('aria-pressed')).toBe('false')
})

test('la réservation réussie provoque une relecture et un refus conserve le résultat', async () => {
  const user = userEvent.setup()
  render(<Bookings />)
  await screen.findByText('Places libres · 3 · Lecture n° 1', {}, {timeout:3000})
  const button = screen.getByText('Réserver')
  await user.click(button)
  expect(button.disabled).toBe(true)
  await screen.findByText('Places libres · 2 · Lecture n° 2', {}, {timeout:3000})
  await user.click(screen.getByText('Simuler un refus'))
  await screen.findByText('Réservation refusée', {}, {timeout:3000})
  screen.getByText('Places libres · 2 · Lecture n° 2')
  expect(button.disabled).toBe(false)
}, 10000)
