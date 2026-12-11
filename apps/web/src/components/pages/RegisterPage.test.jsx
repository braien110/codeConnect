import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { expect, it, vi } from 'vitest'
import RegisterPage from './RegisterPage.jsx'

it('composes the Figma registration screen with the existing authentication pieces', () => {
  render(<RegisterPage />)
  expect(screen.getByRole('heading', { name: 'Cadastro' })).toBeInTheDocument()
  expect(screen.getByRole('img', { name: /Desenvolvedora/ })).toHaveAttribute('src', '/images/Imagens Gerais/IMG2_Desktop.png')
  expect(screen.getByRole('form', { name: 'Cadastrar na CodeConnect' })).toBeInTheDocument()
  expect(screen.getByRole('button', { name: 'Entrar com GitHub' }).querySelector('img')).toHaveAttribute('src', '/images/Ícones/PNG/Github.png')
})

it('opens login and explains unavailable registration providers', async () => {
  const user = userEvent.setup()
  const onLogin = vi.fn()
  render(<RegisterPage onLogin={onLogin} />)

  await user.click(screen.getByRole('button', { name: 'Entrar com Google' }))
  expect(screen.getByRole('status')).toHaveTextContent('O cadastro com Google estará disponível em breve.')
  await user.click(screen.getByRole('button', { name: 'Faça seu login!' }))
  expect(onLogin).toHaveBeenCalledOnce()
})
