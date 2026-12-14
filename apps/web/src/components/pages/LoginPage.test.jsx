import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { expect, it, vi } from 'vitest'
import LoginPage from './LoginPage.jsx'

it('composes the login page with the supplied banner and social assets', () => {
  render(<LoginPage />)
  expect(screen.getByRole('heading', { name: 'Login' })).toBeInTheDocument()
  expect(screen.getByRole('img')).toHaveAttribute('src', '/images/banner-login.png')
  expect(screen.getByRole('button', { name: 'Entrar com GitHub' }).querySelector('img')).toHaveAttribute('src', '/images/Ícones/PNG/Github.png')
})

it('provides feedback for unavailable flows and submits login', async () => {
  const user = userEvent.setup()
  const onLogin = vi.fn().mockResolvedValue(undefined)
  render(<LoginPage onLogin={onLogin} />)
  await user.click(screen.getByRole('button', { name: 'Entrar com Google' }))
  expect(screen.getByRole('status')).toHaveTextContent('O login com Google estará disponível em breve.')
  await user.click(screen.getByRole('button', { name: 'Esqueci a senha' }))
  expect(screen.getByRole('status')).toHaveTextContent('A recuperação de senha estará disponível em breve.')
  await user.click(screen.getByRole('button', { name: 'Crie seu cadastro!' }))
  expect(screen.getByRole('status')).toHaveTextContent('O cadastro estará disponível em breve.')
  await user.type(screen.getByLabelText('Email'), 'pessoa@example.com')
  await user.type(screen.getByLabelText('Senha'), 'senha-de-teste')
  await user.click(screen.getByRole('button', { name: 'Login' }))
  expect(onLogin).toHaveBeenCalledWith({ email: 'pessoa@example.com', password: 'senha-de-teste', remember: true })
})
