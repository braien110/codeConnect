import { useEffect, useState } from 'react'
import { getUser, login, register } from './auth/api.js'
import { clearSession, readSession, saveSession } from './auth/session.js'
import AccountPage from './components/pages/AccountPage.jsx'
import AboutPage from './components/pages/AboutPage.jsx'
import CreatePostPage from './components/pages/CreatePostPage.jsx'
import FeedPage from './components/pages/FeedPage.jsx'
import LoginPage from './components/pages/LoginPage.jsx'
import PostDetailPage from './components/pages/PostDetailPage.jsx'
import RegisterPage from './components/pages/RegisterPage.jsx'
import FeedLayout from './components/templates/FeedLayout.jsx'

export default function App() {
  const [path, setPath] = useState(window.location.pathname)
  const [checking, setChecking] = useState(Boolean(readSession()))
  const [user, setUser] = useState(null)

  function navigate(nextPath) {
    window.history.pushState({}, '', nextPath)
    setPath(nextPath)
  }

  useEffect(() => {
    const syncPath = () => setPath(window.location.pathname)
    window.addEventListener('popstate', syncPath)
    return () => window.removeEventListener('popstate', syncPath)
  }, [])

  useEffect(() => {
    const session = readSession()
    if (!session) return
    let active = true
    getUser(session.token).then((currentUser) => {
      if (!active) return
      setUser(currentUser)
      if (window.location.pathname === '/login' || window.location.pathname === '/cadastro') {
        window.history.replaceState({}, '', '/')
        setPath('/')
      }
    }).catch(() => { if (active) clearSession() }).finally(() => { if (active) setChecking(false) })
    return () => { active = false }
  }, [])

  useEffect(() => {
    document.title = `${path === '/login' ? 'Login' : path === '/cadastro' ? 'Cadastro' : path.startsWith('/posts/') ? 'Post' : path === '/publicar' ? 'Publicar' : 'Feed'} | CodeConnect`
  }, [path])

  useEffect(() => {
    if (!user) return
    const timeout = window.setTimeout(() => { clearSession(); setUser(null) }, Math.max(0, (readSession()?.expiresAt ?? 0) - Date.now()))
    return () => window.clearTimeout(timeout)
  }, [user])

  async function authenticate({ email, password, remember }) {
    const credentials = await login({ email, password })
    const token = saveSession(credentials, remember)
    try {
      setUser(await getUser(token))
      navigate('/')
    } catch (error) { clearSession(); throw error }
  }

  async function createAccount(details) {
    await register(details)
    try { await authenticate(details) } catch { throw new Error('Conta criada. Faça login para continuar.') }
  }

  function logout() { clearSession(); setUser(null); navigate('/') }

  if (checking) return <main className="flex min-h-screen items-center justify-center" role="status">Verificando sessão…</main>
  if (path === '/login') return <LoginPage onLogin={authenticate} onRegister={() => navigate('/cadastro')} />
  if (path === '/cadastro') return <RegisterPage onRegister={createAccount} onLogin={() => navigate('/login')} />

  const postMatch = path.match(/^\/posts\/(\d+)$/)
  return <FeedLayout user={user} onNavigate={navigate} onLogout={logout}>
    {path === '/publicar' ? (user ? <CreatePostPage onNavigate={navigate} /> : <section><p>Entre para publicar.</p><button type="button" onClick={() => navigate('/login')} className="text-green-accent">Fazer login</button></section>)
      : postMatch ? <PostDetailPage id={postMatch[1]} user={user} onNavigate={navigate} />
        : path === '/perfil' && user ? <AccountPage user={user} onLogout={logout} />
          : path === '/sobre' ? <AboutPage />
          : <FeedPage user={user} onNavigate={navigate} />}
  </FeedLayout>
}
