import { render, screen } from '@testing-library/react'
import { expect, it } from 'vitest'
import FormField from './FormField.jsx'

it('associates the label and validation message with its input', () => {
  render(<FormField label="Email ou usuário" error="Informe seu email ou usuário." />)
  const input = screen.getByRole('textbox', { name: 'Email ou usuário' })
  expect(input).toHaveAccessibleDescription('Informe seu email ou usuário.')
  expect(input).toHaveAttribute('aria-invalid', 'true')
})
