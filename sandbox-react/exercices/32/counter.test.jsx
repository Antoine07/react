import { afterEach, expect, test, vi } from 'vitest'
import { render, screen, cleanup } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import Counter from './Counter.jsx'

afterEach(cleanup)
test('Ada peut encore valider à quatre', async () => {
  const user = userEvent.setup()
  const increment = vi.fn()
  render(<Counter name="Ada" value={4} increment={increment} />)
  const button = screen.getByRole('button', { name: 'Valider pour Ada' })
  await user.click(button)
  expect(increment).toHaveBeenCalledTimes(1)
})

// TODO Tester la limite de cinq validations.
