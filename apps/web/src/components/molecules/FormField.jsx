import { useId } from 'react'
import Input from '../atoms/Input.jsx'

export default function FormField({ label, error, variant = 'default', ...props }) {
  const id = useId()

  return (
    <div className={`flex flex-col ${variant === 'register' ? 'gap-2' : 'gap-1.5'}`}>
      <label htmlFor={id} className={variant === 'register' ? 'text-lg' : 'text-sm'}>{label}</label>
      <Input id={id} variant={variant} invalid={Boolean(error)} aria-describedby={error ? `${id}-error` : undefined} {...props} />
      {error && <p id={`${id}-error`} className="text-xs text-error">{error}</p>}
    </div>
  )
}
