import { useState } from 'react'
import { ArrowRightIcon } from '@phosphor-icons/react'
import Button from '../atoms/Button.jsx'
import Checkbox from '../atoms/Checkbox.jsx'
import FormField from '../molecules/FormField.jsx'

export default function RegisterForm({ onSubmit }) {
  const [errors, setErrors] = useState({})
  const [pending, setPending] = useState(false)
  const [message, setMessage] = useState('')

  async function handleSubmit(event) {
    event.preventDefault()
    if (pending) return

    const form = event.currentTarget
    const values = new FormData(form)
    const name = values.get('name').trim()
    const email = values.get('email').trim().toLowerCase()
    const password = values.get('password')
    const nextErrors = {
      name: name ? '' : 'Informe seu nome completo.',
      email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? '' : 'Informe um email válido.',
      password: password ? '' : 'Informe sua senha.',
    }
    setErrors(nextErrors)
    setMessage('')
    const firstInvalid = Object.keys(nextErrors).find((key) => nextErrors[key])
    if (firstInvalid) {
      form.elements.namedItem(firstInvalid).focus()
      return
    }

    setPending(true)
    try {
      await onSubmit({ name, email, password, remember: values.has('remember') })
    } catch (error) {
      if (error?.errors) {
        setErrors({
          name: error.errors.name?.[0] || '',
          email: error.errors.email?.[0] || '',
          password: error.errors.password?.[0] || '',
        })
      }
      setMessage(error instanceof Error ? error.message : 'Não foi possível criar sua conta. Tente novamente.')
    } finally {
      setPending(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate aria-label="Cadastrar na CodeConnect" aria-busy={pending}>
      <fieldset disabled={pending} className="space-y-4">
        <FormField variant="register" label="Nome" name="name" autoComplete="name" placeholder="Nome completo" required error={errors.name} />
        <FormField variant="register" label="Email" name="email" type="email" autoComplete="email" placeholder="Digite seu email" required error={errors.email} />
        <div>
          <FormField variant="register" label="Senha" name="password" type="password" autoComplete="new-password" placeholder="******" required error={errors.password} />
          <div className="mt-2"><Checkbox variant="register" name="remember" defaultChecked>Lembrar-me</Checkbox></div>
        </div>
      </fieldset>
      <div className="mt-8">
        <Button variant="register" type="submit" disabled={pending}>{pending ? 'Cadastrando…' : 'Cadastrar'}{!pending && <ArrowRightIcon size="1.25rem" aria-hidden="true" />}</Button>
      </div>
      {message && <p role="alert" className="mt-3 text-xs text-error">{message}</p>}
    </form>
  )
}
