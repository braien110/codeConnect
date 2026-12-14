import { act, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { expect, it, vi } from 'vitest'
import RegisterForm from './RegisterForm.jsx'

it('validates registration fields and focuses the first invalid value', async () => {
  const user = userEvent.setup()
  const onSubmit = vi.fn()
  render(<RegisterForm onSubmit={onSubmit} />)

  await user.click(screen.getByRole('button', { name: 'Cadastrar' }))
  expect(onSubmit).not.toHaveBeenCalled()
  expect(screen.getByLabelText('Nome')).toHaveFocus()
  expect(screen.getByLabelText('Email')).toHaveAccessibleDescription('Informe um email válido.')

  await user.type(screen.getByLabelText('Nome'), 'Ana Silva')
  await user.type(screen.getByLabelText('Email'), 'email-invalido')
  await user.type(screen.getByLabelText('Senha'), 'uma-senha')
  await user.click(screen.getByRole('button', { name: 'Cadastrar' }))
  expect(screen.getByLabelText('Email')).toHaveFocus()
  expect(onSubmit).not.toHaveBeenCalled()
})

it('submits trimmed registration details and the remember preference', async () => {
  const user = userEvent.setup()
  const onSubmit = vi.fn().mockResolvedValue(undefined)
  render(<RegisterForm onSubmit={onSubmit} />)

  await user.type(screen.getByLabelText('Nome'), ' Ana Silva ')
  await user.type(screen.getByLabelText('Email'), ' Ana@Example.com ')
  await user.type(screen.getByLabelText('Senha'), ' senha segura ')
  await user.click(screen.getByRole('checkbox', { name: 'Lembrar-me' }))
  await user.click(screen.getByRole('button', { name: 'Cadastrar' }))

  expect(onSubmit).toHaveBeenCalledWith({
    name: 'Ana Silva',
    email: 'ana@example.com',
    password: ' senha segura ',
    remember: false,
  })
})

it('blocks duplicate submissions and shows a request error', async () => {
  const user = userEvent.setup()
  let rejectRequest
  const onSubmit = vi.fn(() => new Promise((resolve, reject) => { rejectRequest = reject }))
  render(<RegisterForm onSubmit={onSubmit} />)

  await user.type(screen.getByLabelText('Nome'), 'Ana Silva')
  await user.type(screen.getByLabelText('Email'), 'ana@example.com')
  await user.type(screen.getByLabelText('Senha'), 'senha segura')
  await user.click(screen.getByRole('button', { name: 'Cadastrar' }))
  const button = screen.getByRole('button', { name: 'Cadastrando…' })
  expect(button).toBeDisabled()
  expect(screen.getByLabelText('Senha')).toBeDisabled()
  await user.click(button)
  expect(onSubmit).toHaveBeenCalledOnce()

  await act(async () => rejectRequest(new Error('Cadastro indisponível.')))
  expect(screen.getByRole('alert')).toHaveTextContent('Cadastro indisponível.')
  expect(screen.getByRole('button', { name: 'Cadastrar' })).toBeEnabled()
})

it('shows server validation beside the affected field', async () => {
  const user = userEvent.setup()
  const onSubmit = vi.fn().mockRejectedValue({ message: 'Dados inválidos.', errors: { email: ['Este email já está em uso.'] } })
  render(<RegisterForm onSubmit={onSubmit} />)
  await user.type(screen.getByLabelText('Nome'), 'Ana')
  await user.type(screen.getByLabelText('Email'), 'ana@example.com')
  await user.type(screen.getByLabelText('Senha'), 'senha123')
  await user.click(screen.getByRole('button', { name: 'Cadastrar' }))
  expect(await screen.findByText('Este email já está em uso.')).toBeInTheDocument()
  expect(screen.getByLabelText('Email')).toHaveAttribute('aria-invalid', 'true')
})
