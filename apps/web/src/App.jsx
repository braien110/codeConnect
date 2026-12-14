import { useEffect, useState } from 'react'
import { getUser, login, register } from './auth/api.js'
import { clearSession, readSession, saveSession } from './auth/session.js'
import AccountPage from './components/pages/AccountPage.jsx'
import LoginPage from './components/pages/LoginPage.jsx'
import RegisterPage from './components/pages/RegisterPage.jsx'

export default function App() {
  const [path, setPath] = useState(window.location.pathname)
  const [savedSession] = useState(readSession)
  const [checking, setChecking] = useState(Boolean(savedSession))
  const [user, setUser] = useState(null)

  function navigate(nextPath) {
    window.history.pushState({}, '', nextPath)
    setPath(nextPath)
  }
  useEffect(() => {
    function syncPath() {
      setPath(window.location.pathname)
    }
    window.addEventListener('popstate', syncPath)
    return () => window.removeEventListener('popstate', syncPath)
  }, [])

  useEffect(() => {
    if (!savedSession) return
    let active = true
    getUser(savedSession.token).then((currentUser) => {
      if (!active) return
      setUser(currentUser)
      if (window.location.pathname !== '/') {
        window.history.replaceState({}, '', '/')
        setPath('/')
      }
    }).catch(() => {
      if (active) clearSession()
    }).finally(() => {
      if (active) setChecking(false)
    })
    return () => { active = false }
  }, [savedSession])

  useEffect(() => {
    document.title = `${user ? 'Minha conta' : path === '/cadastro' ? 'Cadastro' : 'Login'} | CodeConnect`
  }, [path, user])

  useEffect(() => {
    if (!user) return
    const session = readSession()
    const timeout = window.setTimeout(() => {
      clearSession()
      setUser(null)
      navigate('/login')
    }, Math.max(0, (session?.expiresAt ?? 0) - Date.now()))
    return () => window.clearTimeout(timeout)
  }, [user])

  async function authenticate({ email, password, remember }) {
    const credentials = await login({ email, password })
    const token = saveSession(credentials, remember)
    try {
      const currentUser = await getUser(token)
      setUser(currentUser)
      navigate('/')
    } catch (error) {
      clearSession()
      throw error
    }
  }

  async function createAccount(details) {
    await register(details)
    try {
      await authenticate(details)
    } catch {
      throw new Error('Conta criada. Faça login para continuar.')
    }
  }

  function logout() {
    clearSession()
    setUser(null)
    navigate('/login')
  }

  if (checking) {
    return <main className="flex min-h-screen items-center justify-center" role="status">Verificando sessão…</main>
  }
  if (user) return <AccountPage user={user} onLogout={logout} />
  return path === '/cadastro'
    ? <RegisterPage onRegister={createAccount} onLogin={() => navigate('/login')} />
    : <LoginPage onLogin={authenticate} onRegister={() => navigate('/cadastro')} />
}
