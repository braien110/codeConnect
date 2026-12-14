import { act, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { expect, it, vi } from 'vitest'
import LoginForm from './LoginForm.jsx'

it('validates required values and focuses the first invalid field', async () => {
  const user = userEvent.setup()
  const onSubmit = vi.fn()
  render(<LoginForm onSubmit={onSubmit} />)
  await user.click(screen.getByRole('button', { name: 'Login' }))
  expect(onSubmit).not.toHaveBeenCalled()
  expect(screen.getByLabelText('Email')).toHaveFocus()
  expect(screen.getByLabelText('Senha')).toHaveAccessibleDescription('Informe sua senha.')
  await user.type(screen.getByLabelText('Email'), '   ')
  await user.type(screen.getByLabelText('Senha'), 'senha-de-teste')
  await user.click(screen.getByRole('button', { name: 'Login' }))
  expect(onSubmit).not.toHaveBeenCalled()
})

it('submits trimmed credentials and the selected remember preference', async () => {
  const user = userEvent.setup()
  const onSubmit = vi.fn().mockResolvedValue(undefined)
  render(<LoginForm onSubmit={onSubmit} />)
  await user.type(screen.getByLabelText('Email'), ' Pessoa@Example.com ')
  await user.type(screen.getByLabelText('Senha'), ' senha ')
  await user.click(screen.getByRole('checkbox', { name: 'Lembrar-me' }))
  await user.click(screen.getByRole('button', { name: 'Login' }))
  expect(onSubmit).toHaveBeenCalledWith({ email: 'pessoa@example.com', password: ' senha ', remember: false })
  expect(screen.getByRole('button', { name: 'Login' })).toBeEnabled()
})

it('prevents duplicate submissions and restores controls after a request error', async () => {
  const user = userEvent.setup()
  let rejectRequest
  const onSubmit = vi.fn(() => new Promise((resolve, reject) => { rejectRequest = reject }))
  render(<LoginForm onSubmit={onSubmit} />)
  await user.type(screen.getByLabelText('Email'), 'pessoa@example.com')
  await user.type(screen.getByLabelText('Senha'), 'senha-de-teste')
  await user.click(screen.getByRole('button', { name: 'Login' }))
  const button = screen.getByRole('button', { name: 'Entrando…' })
  expect(button).toBeDisabled()
  expect(screen.getByLabelText('Senha')).toBeDisabled()
  await user.click(button)
  expect(onSubmit).toHaveBeenCalledOnce()
  await act(async () => rejectRequest(new Error('Credenciais inválidas.')))
  expect(screen.getByRole('alert')).toHaveTextContent('Credenciais inválidas.')
  expect(screen.getByRole('button', { name: 'Login' })).toBeEnabled()
})

it('opens password recovery without submitting the form', async () => {
  const user = userEvent.setup()
  const onForgotPassword = vi.fn()
  const onSubmit = vi.fn()
  render(<LoginForm onSubmit={onSubmit} onForgotPassword={onForgotPassword} />)
  await user.click(screen.getByRole('button', { name: 'Esqueci a senha' }))
  expect(onForgotPassword).toHaveBeenCalledOnce()
  expect(onSubmit).not.toHaveBeenCalled()
})

it('shows server validation for the email field', async () => {
  const user = userEvent.setup()
  const onSubmit = vi.fn().mockRejectedValue({ message: 'Dados inválidos.', errors: { email: ['Email inválido.'] } })
  render(<LoginForm onSubmit={onSubmit} />)
  await user.type(screen.getByLabelText('Email'), 'ana@example.com')
  await user.type(screen.getByLabelText('Senha'), 'senha123')
  await user.click(screen.getByRole('button', { name: 'Login' }))
  expect(await screen.findByText('Email inválido.')).toBeInTheDocument()
})
