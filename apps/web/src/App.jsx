import { useEffect, useState } from 'react'
import LoginPage from './components/pages/LoginPage.jsx'
import RegisterPage from './components/pages/RegisterPage.jsx'

export default function App() {
  const [path, setPath] = useState(window.location.pathname)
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
    document.title = `${path === '/cadastro' ? 'Cadastro' : 'Login'} | CodeConnect`
  }, [path])
  return path === '/cadastro'
    ? <RegisterPage onLogin={() => navigate('/login')} />
    : <LoginPage onRegister={() => navigate('/cadastro')} />
}
