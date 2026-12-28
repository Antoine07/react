import { afterEach, expect, test } from 'vitest'
import { cleanup, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import Controlled from './Controlled.jsx'
import Manual from './Manual.jsx'
import Validation from './Validation.jsx'
import Registration from './Registration.jsx'
import Selection from './Selection.jsx'
import Cache from './Cache.jsx'

afterEach(cleanup)

test('saisir un autre nom ne le confirme pas', async () => {
  const user = userEvent.setup()
  render(<Controlled />)
  const field = screen.getByLabelText('Prénom')
  await user.type(field, 'Ada{Enter}')
  await user.clear(field)
  await user.type(field, 'Lin')
  expect(screen.getByRole('status').textContent).toContain('Ada')
})

test('le prénom est contrôlé après suppression des espaces', async () => {
  const user = userEvent.setup()
  render(<Manual />)
  await user.type(screen.getByLabelText('Prénom'), ' A {Enter}')
  expect(screen.getByRole('alert').textContent).toContain('deux caractères')
  await user.clear(screen.getByLabelText('Prénom'))
  await user.type(screen.getByLabelText('Prénom'), 'Ada{Enter}')
  expect(screen.getByRole('alert').textContent).toBe('')
  expect(screen.getByRole('status').textContent).toContain('Ada')
})

test.each([Validation, Registration])('validation des trois champs · %s', async Component => {
  const user = userEvent.setup()
  render(<Component />)
  async function fill(name, email, age) {
    for (const [label, value] of [['Prénom', name], ['E-mail', email], ['Âge', age]]) {
      const field = screen.getByLabelText(label)
      await user.clear(field)
      await user.type(field, value)
    }
    await user.click(screen.getByRole('button'))
  }
  await fill('A','ada','17')
  await screen.findByText('Adresse e-mail invalide.')
  screen.getByText('Deux caractères minimum.')
  screen.getByText('18 ans minimum pour cet atelier.')
  await fill(' Ada ', 'ada@example.org', '18')
  await screen.findByText('Dernière confirmation · Ada')
  expect(screen.getAllByRole('alert').every(item => !item.textContent)).toBe(true)
})

test('changer l’aide conserve la sélection', async () => {
  const user = userEvent.setup()
  render(<Selection />)
  await user.click(screen.getByText('Choisir Lin'))
  await user.click(screen.getByText(/masquer l’aide/))
  screen.getByText('Sélection · Lin')
})

test('un retour rapide garde la lecture et actualiser la renouvelle', async () => {
  const user = userEvent.setup()
  render(<Cache />)
  await screen.findByText('Lecture n° 1')
  await user.click(screen.getByText('Masquer la liste'))
  await user.click(screen.getByText('Afficher la liste'))
  screen.getByText('Lecture n° 1')
  await user.click(screen.getByText('Actualiser'))
  await screen.findByText('Lecture n° 2')
})
