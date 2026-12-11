import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { expect, it } from 'vitest'
import App from './App.jsx'

it('opens the login page through the application entry point', () => {
  render(<App />)
  expect(screen.getByRole('form', { name: 'Entrar na CodeConnect' })).toBeInTheDocument()
})

it('navigates between login and registration', async () => {
  const user = userEvent.setup()
  render(<App />)
  await user.click(screen.getByRole('button', { name: 'Crie seu cadastro!' }))
  expect(window.location.pathname).toBe('/cadastro')
  expect(screen.getByRole('form', { name: 'Cadastrar na CodeConnect' })).toBeInTheDocument()
  expect(document.title).toBe('Cadastro | CodeConnect')

  await user.click(screen.getByRole('button', { name: 'Faça seu login!' }))
  expect(window.location.pathname).toBe('/login')
  expect(screen.getByRole('form', { name: 'Entrar na CodeConnect' })).toBeInTheDocument()
  expect(document.title).toBe('Login | CodeConnect')
})
