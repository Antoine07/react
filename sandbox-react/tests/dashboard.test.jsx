import { afterEach, expect, test, vi } from 'vitest'
import { cleanup, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router'
import App from '../dashboard/src/App.jsx'

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})

const ada = { id: 'ada', name: 'Ada', completed: 2 }
const lin = { id: 'lin', name: 'Lin', completed: 0 }

async function signIn(...responses) {
  const user = userEvent.setup()
  const fetchMock = vi.fn().mockResolvedValueOnce(Response.json({ token: 'demo' }))
  for (const response of responses) fetchMock.mockResolvedValueOnce(response)
  vi.stubGlobal('fetch', fetchMock)
  render(
    <MemoryRouter initialEntries={['/eleves/ada']}>
      <App />
    </MemoryRouter>,
  )
  expect(screen.queryByText('Ada')).toBeNull()
  await user.type(await screen.findByLabelText('Identifiant'), 'prof')
  await user.type(screen.getByLabelText('Code'), 'atelier')
  await user.click(screen.getByRole('button', { name: 'Se connecter' }))
  return user
}

test('recherche, validation, fiche, retour et déconnexion', async () => {
  const user = await signIn(Response.json([ada, lin]), Response.json({ ...lin, completed: 1 }))
  await screen.findByText('Ada')
  await user.type(screen.getByLabelText('Chercher un étudiant'), 'LIN')
  expect(screen.queryByText('Ada')).toBeNull()
  await user.click(screen.getByRole('button', { name: 'Valider pour Lin' }))
  await screen.findByText('Total de la classe · 3')
  await user.click(screen.getByRole('link', { name: 'Voir Lin' }))
  await screen.findByText('Lin · 1 / 5')
  await user.click(screen.getByText('Retour à la liste'))
  expect(screen.getByLabelText('Chercher un étudiant').value).toBe('LIN')
  await user.click(screen.getByText('Se déconnecter'))
  await screen.findByLabelText('Identifiant')
  expect(screen.queryByText('Lin')).toBeNull()
})

test.each([
  [401, 'Session expirée. Reconnectez-vous.'],
  [403, 'Accès refusé.'],
])('le serveur répond %i', async (status, message) => {
  await signIn(Response.json({}, { status }))
  await screen.findByText(message)
  expect(Boolean(screen.queryByText('Se déconnecter'))).toBe(status === 403)
})

test('un échec peut être suivi d’une liste vide', async () => {
  const user = await signIn(Response.json({}, { status: 500 }), Response.json([]))
  await user.click(await screen.findByText('Réessayer'))
  await screen.findByText('Aucune inscription.')
})

test('effacer restaure la liste et le focus sans modifier le bilan', async () => {
  const previousTitle = document.title
  const user = await signIn(Response.json([ada, lin]))
  const input = await screen.findByLabelText('Chercher un étudiant')
  await user.type(input, 'xyz')
  await screen.findByText('Aucun résultat. Effacez le filtre.')
  screen.getByText('Total de la classe · 2')
  expect(document.title).toBe('0 résultat(s)')
  await user.click(screen.getByRole('button', { name: 'Effacer' }))
  expect(document.activeElement).toBe(input)
  expect(input.value).toBe('')
  screen.getByText('Ada')
  screen.getByText('Lin')
  screen.getByText('Total de la classe · 2')
  expect(document.title).toBe('2 résultat(s)')
  await user.click(screen.getByText('Voir Lin'))
  expect(document.title).toBe(previousTitle)
})

test('après une réponse perdue, relire la liste sans renvoyer la validation', async () => {
  const user = await signIn(Response.json([ada, lin]))
  const fetchMock = vi.mocked(fetch)
  fetchMock
    .mockRejectedValueOnce(new TypeError('Connexion interrompue'))
    .mockResolvedValueOnce(Response.json([ada, { ...lin, completed: 1 }]))
  const button = await screen.findByRole('button', { name: 'Valider pour Lin' })
  await user.click(button)
  await screen.findByText('Enregistrement incertain.')
  expect(button.disabled).toBe(true)
  await user.click(screen.getByText('Recharger la liste'))
  await screen.findByText('Total de la classe · 3')
  expect(fetchMock.mock.calls.filter(([url]) => url.endsWith('/validation'))).toHaveLength(1)
})
