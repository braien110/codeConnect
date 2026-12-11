import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { expect, it } from 'vitest'
import Checkbox from './Checkbox.jsx'

it('toggles the remember preference through its label and keyboard', async () => {
  const user = userEvent.setup()
  render(<Checkbox defaultChecked>Lembrar-me</Checkbox>)
  const checkbox = screen.getByRole('checkbox', { name: 'Lembrar-me' })
  expect(checkbox).toBeChecked()
  await user.click(screen.getByText('Lembrar-me'))
  expect(checkbox).not.toBeChecked()
  await user.keyboard(' ')
  expect(checkbox).toBeChecked()
})
