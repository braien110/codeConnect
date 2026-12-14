const KEY = 'codeconnect.auth'

export function clearSession() {
  localStorage.removeItem(KEY)
  sessionStorage.removeItem(KEY)
}

export function saveSession({ access_token: token, expires_in: seconds }, remember) {
  if (!token || !Number.isFinite(seconds) || seconds <= 0) {
    throw new Error('A resposta de autenticação é inválida.')
  }
  clearSession()
  const storage = remember ? localStorage : sessionStorage
  storage.setItem(KEY, JSON.stringify({ token, expiresAt: Date.now() + seconds * 1000 }))
  return token
}

export function readSession() {
  for (const storage of [sessionStorage, localStorage]) {
    const raw = storage.getItem(KEY)
    if (!raw) continue
    try {
      const session = JSON.parse(raw)
      if (typeof session.token === 'string' && session.token && Number.isFinite(session.expiresAt) && session.expiresAt > Date.now()) {
        return session
      }
    } catch {
      // Remove malformed stored data below.
    }
    storage.removeItem(KEY)
  }
  return null
}
