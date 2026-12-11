import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { expect, it } from 'vitest'
import Input from './Input.jsx'

it('accepts input, masks passwords, and exposes invalid state', async () => {
  const user = userEvent.setup()
  const { rerender } = render(<Input aria-label="Senha" type="password" />)
  await user.type(screen.getByLabelText('Senha'), 'senha-de-teste')
  expect(screen.getByLabelText('Senha')).toHaveValue('senha-de-teste')
  expect(screen.getByLabelText('Senha')).toHaveAttribute('type', 'password')
  rerender(<Input aria-label="Senha" type="password" invalid />)
  expect(screen.getByLabelText('Senha')).toHaveAttribute('aria-invalid', 'true')
})
