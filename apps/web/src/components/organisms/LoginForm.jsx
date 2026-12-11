import { useState } from 'react'
import { ArrowRightIcon } from '@phosphor-icons/react'
import Button from '../atoms/Button.jsx'
import Checkbox from '../atoms/Checkbox.jsx'
import FormField from '../molecules/FormField.jsx'

export default function LoginForm({ onSubmit, onForgotPassword }) {
  const [errors, setErrors] = useState({})
  const [pending, setPending] = useState(false)
  const [message, setMessage] = useState('')

  async function handleSubmit(event) {
    event.preventDefault()
    if (pending) return

    const form = event.currentTarget
    const values = new FormData(form)
    const username = values.get('username').trim()
    const password = values.get('password')
    const nextErrors = {
      username: username ? '' : 'Informe seu email ou usuário.',
      password: password ? '' : 'Informe sua senha.',
    }
    setErrors(nextErrors)
    setMessage('')

    if (nextErrors.username || nextErrors.password) {
      form.elements.namedItem(nextErrors.username ? 'username' : 'password').focus()
      return
    }

    setPending(true)
    try {
      await onSubmit({ username, password, remember: values.has('remember') })
    } catch (error) {
      setMessage(error instanceof Error ? error.message : 'Não foi possível entrar. Tente novamente.')
    } finally {
      setPending(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate aria-label="Entrar na CodeConnect" aria-busy={pending}>
      <fieldset disabled={pending} className="space-y-3">
        <FormField
          label="Email ou usuário"
          name="username"
          autoComplete="username"
          placeholder="usuario123"
          required
          error={errors.username}
        />
        <div>
          <FormField
            label="Senha"
            name="password"
            type="password"
            autoComplete="current-password"
            placeholder="••••••"
            required
            error={errors.password}
          />
          <div className="mt-1.5 flex items-center justify-between gap-2">
            <Checkbox name="remember" defaultChecked>Lembrar-me</Checkbox>
            <button type="button" onClick={onForgotPassword} className="rounded-sm text-xs underline underline-offset-2 hover:text-green-accent">Esqueci a senha</button>
          </div>
        </div>
      </fieldset>
      <div className="mt-7">
        <Button type="submit" disabled={pending}>
          {pending ? 'Entrando…' : 'Login'}
          {!pending && <ArrowRightIcon size="1rem" aria-hidden="true" />}
        </Button>
      </div>
      {message && <p role="alert" className="mt-3 text-xs text-error">{message}</p>}
    </form>
  )
}
