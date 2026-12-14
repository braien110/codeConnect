import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, beforeEach, expect, it, vi } from 'vitest'
import { clearSession, saveSession } from './auth/session.js'
import App from './App.jsx'

beforeEach(() => {
  clearSession()
  window.history.replaceState({}, '', '/login')
})

afterEach(() => {
  clearSession()
  vi.unstubAllGlobals()
})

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

it('registers, logs in, reads the user, and logs out', async () => {
  const user = userEvent.setup()
  const fetch = vi.fn()
    .mockResolvedValueOnce({ ok: true, json: async () => ({ id: 1, name: 'Ana' }) })
    .mockResolvedValueOnce({ ok: true, json: async () => ({ access_token: 'jwt', expires_in: 3600 }) })
    .mockResolvedValueOnce({ ok: true, json: async () => ({ id: 1, name: 'Ana', email: 'ana@example.com' }) })
  vi.stubGlobal('fetch', fetch)
  render(<App />)

  await user.click(screen.getByRole('button', { name: 'Crie seu cadastro!' }))
  await user.type(screen.getByLabelText('Nome'), 'Ana')
  await user.type(screen.getByLabelText('Email'), 'ana@example.com')
  await user.type(screen.getByLabelText('Senha'), 'senha123')
  await user.click(screen.getByRole('button', { name: 'Cadastrar' }))

  expect(await screen.findByText('Olá, Ana!')).toBeInTheDocument()
  expect(window.location.pathname).toBe('/')
  expect(fetch).toHaveBeenCalledTimes(3)
  expect(localStorage.length).toBe(1)
  await user.click(screen.getByRole('button', { name: 'Sair' }))
  expect(window.location.pathname).toBe('/login')
  expect(localStorage.length).toBe(0)
  expect(screen.getByRole('form', { name: 'Entrar na CodeConnect' })).toBeInTheDocument()
})

it('restores a valid session through /api/user', async () => {
  saveSession({ access_token: 'jwt', expires_in: 3600 }, false)
  const fetch = vi.fn().mockResolvedValue({ ok: true, json: async () => ({ name: 'Ana', email: 'ana@example.com' }) })
  vi.stubGlobal('fetch', fetch)
  render(<App />)
  expect(screen.getByRole('status')).toHaveTextContent('Verificando sessão…')
  expect(await screen.findByText('Olá, Ana!')).toBeInTheDocument()
  expect(fetch).toHaveBeenCalledWith('/api/user', expect.objectContaining({ headers: expect.objectContaining({ Authorization: 'Bearer jwt' }) }))
})

it('rejects an invalid stored token and shows login', async () => {
  saveSession({ access_token: 'expired-on-server', expires_in: 3600 }, true)
  vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ ok: false, status: 401, json: async () => ({ message: 'Unauthenticated.' }) }))
  render(<App />)
  expect(await screen.findByRole('form', { name: 'Entrar na CodeConnect' })).toBeInTheDocument()
  expect(localStorage.length).toBe(0)
})
