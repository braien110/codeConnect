import { useState } from 'react'
import LoginForm from '../organisms/LoginForm.jsx'
import SocialLogin from '../molecules/SocialLogin.jsx'
import AuthLayout from '../templates/AuthLayout.jsx'

async function submitLogin() {
  throw new Error('O login ainda não está conectado ao servidor.')
}

export default function LoginPage({ onLogin = submitLogin, onRegister }) {
  const [notice, setNotice] = useState('')

  return (
    <AuthLayout banner="/images/banner-login.png" bannerAlt="Desenvolvedora em um ambiente tecnológico iluminado de verde, com a marca CodeConnect.">
      <header className="mb-8">
        <h1 className="text-2xl font-semibold">Login</h1>
        <p className="mt-5 text-base">Boas-vindas! Faça seu login.</p>
      </header>
      <LoginForm onSubmit={onLogin} onForgotPassword={() => setNotice('A recuperação de senha estará disponível em breve.')} />
      <SocialLogin onSelect={(provider) => setNotice(`O login com ${provider} estará disponível em breve.`)} />
      <footer className="mt-5 text-center">
        <p className="text-xs">Ainda não tem conta?</p>
        <button type="button" onClick={() => onRegister ? onRegister() : setNotice('O cadastro estará disponível em breve.')} className="mt-2 inline-flex items-center justify-center gap-3 rounded-sm text-sm text-green-accent hover:underline hover:underline-offset-4">
          Crie seu cadastro!
          <img src="/images/Ícones/PNG/assignment.png" alt="" className="h-4 w-auto" />
        </button>
      </footer>
      {notice && <p role="status" className="mt-4 text-center text-xs text-light-gray">{notice}</p>}
    </AuthLayout>
  )
}
