import { useState } from 'react'
import AuthLayout from '../templates/AuthLayout.jsx'
import RegisterForm from '../organisms/RegisterForm.jsx'
import SocialLogin from '../molecules/SocialLogin.jsx'

async function submitRegistration() {
  throw new Error('O cadastro ainda não está conectado ao servidor.')
}

export default function RegisterPage({ onRegister = submitRegistration, onLogin }) {
  const [notice, setNotice] = useState('')
  return (
    <AuthLayout variant="register" banner="/images/Imagens Gerais/IMG2_Desktop.png" bannerAlt="Desenvolvedora em um ambiente tecnológico iluminado de verde, com a marca CodeConnect.">
      <header className="mb-8">
        <h1 className="text-2xl font-semibold leading-normal min-[900px]:text-3xl">Cadastro</h1>
        <p className="mt-6 text-lg leading-normal min-[900px]:text-xl">Olá! Preencha seus dados.</p>
      </header>
      <RegisterForm onSubmit={onRegister} />
      <SocialLogin variant="register" onSelect={(provider) => setNotice(`O cadastro com ${provider} estará disponível em breve.`)} />
      <footer className="mt-8 flex flex-wrap items-center gap-2 text-base min-[900px]:text-lg">
        <span>Já tem conta?</span>
        <button type="button" onClick={onLogin} className="inline-flex items-center gap-2 rounded-sm text-green-accent hover:underline hover:underline-offset-4">
          Faça seu login!<img src="/images/Ícones/SVG/login.svg" alt="" className="h-[18px] w-5" />
        </button>
      </footer>
      {notice && <p role="status" className="mt-4 text-center text-xs text-light-gray">{notice}</p>}
    </AuthLayout>
  )
}
