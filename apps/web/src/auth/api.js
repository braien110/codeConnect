export class ApiError extends Error {
  constructor(message, status, errors = {}) {
    super(message)
    this.name = 'ApiError'
    this.status = status
    this.errors = errors
  }
}

async function request(path, { method = 'GET', body, token } = {}) {
  let response
  try {
    response = await fetch(`/api/${path}`, {
      method,
      headers: {
        Accept: 'application/json',
        ...(body ? { 'Content-Type': 'application/json' } : {}),
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
      ...(body ? { body: JSON.stringify(body) } : {}),
    })
  } catch {
    throw new ApiError('Não foi possível conectar ao servidor. Tente novamente.', 0)
  }

  const data = await response.json().catch(() => null)
  if (!response.ok) {
    const fallback = response.status === 401
      ? 'Email ou senha inválidos.'
      : response.status === 429
        ? 'Muitas tentativas. Aguarde um minuto e tente novamente.'
        : 'Não foi possível concluir a solicitação. Tente novamente.'
    throw new ApiError(response.status === 401 || response.status === 429 ? fallback : data?.message || fallback, response.status, data?.errors)
  }
  return data
}

export function register({ name, email, password }) {
  return request('register', { method: 'POST', body: { name, email, password } })
}

export function login({ email, password }) {
  return request('login', { method: 'POST', body: { email, password } })
}

export function getUser(token) {
  return request('user', { token })
}
