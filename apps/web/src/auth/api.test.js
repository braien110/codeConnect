import { afterEach, expect, it, vi } from 'vitest'
import { getUser, login, register } from './api.js'

afterEach(() => vi.unstubAllGlobals())

it('sends registration and login payloads and authenticates the user request', async () => {
  const fetch = vi.fn()
    .mockResolvedValueOnce({ ok: true, json: async () => ({ id: 1 }) })
    .mockResolvedValueOnce({ ok: true, json: async () => ({ access_token: 'jwt', expires_in: 3600 }) })
    .mockResolvedValueOnce({ ok: true, json: async () => ({ name: 'Ana' }) })
  vi.stubGlobal('fetch', fetch)

  await register({ name: 'Ana', email: 'ana@example.com', password: 'senha123', remember: true })
  await login({ email: 'ana@example.com', password: 'senha123', remember: true })
  await getUser('jwt')

  expect(fetch).toHaveBeenNthCalledWith(1, '/api/register', expect.objectContaining({ method: 'POST', body: JSON.stringify({ name: 'Ana', email: 'ana@example.com', password: 'senha123' }) }))
  expect(fetch).toHaveBeenNthCalledWith(2, '/api/login', expect.objectContaining({ method: 'POST', body: JSON.stringify({ email: 'ana@example.com', password: 'senha123' }) }))
  expect(fetch).toHaveBeenNthCalledWith(3, '/api/user', expect.objectContaining({ headers: expect.objectContaining({ Authorization: 'Bearer jwt' }) }))
})

it.each([
  [401, 'Email ou senha inválidos.'],
  [429, 'Muitas tentativas. Aguarde um minuto e tente novamente.'],
])('shows a useful message for HTTP %i', async (status, message) => {
  vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ ok: false, status, json: async () => ({ message: 'Backend error' }) }))
  await expect(login({ email: 'ana@example.com', password: 'x' })).rejects.toMatchObject({ status, message })
})

it('preserves validation errors from HTTP 422', async () => {
  vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ ok: false, status: 422, json: async () => ({ message: 'Inválido', errors: { email: ['Email já usado.'] } }) }))
  await expect(register({ name: 'Ana', email: 'ana@example.com', password: 'x' })).rejects.toMatchObject({ status: 422, errors: { email: ['Email já usado.'] } })
})
