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
        ...(body && !(body instanceof FormData) ? { 'Content-Type': 'application/json' } : {}),
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
      ...(body ? { body: body instanceof FormData ? body : JSON.stringify(body) } : {}),
    })
  } catch {
    throw new ApiError('Não foi possível conectar ao servidor. Tente novamente.', 0)
  }

  const data = response.status === 204 ? null : await response.json().catch(() => null)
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

export function listPosts({ q = '', tag = '', sort = 'recent', page = 1 } = {}, token) {
  const params = new URLSearchParams({ sort, page: String(page) })
  if (q) params.set('q', q)
  if (tag) params.set('tag', tag)
  return request(`posts?${params}`, { token })
}

export function getPost(id, token) {
  return request(`posts/${id}`, { token })
}

export function createPost(data, token) {
  return request('posts', { method: 'POST', body: data, token })
}

export function createComment(id, body, token) {
  return request(`posts/${id}/comments`, { method: 'POST', body: { body }, token })
}

export function setPostLiked(id, liked, token) {
  return request(`posts/${id}/likes`, { method: liked ? 'PUT' : 'DELETE', token })
}
