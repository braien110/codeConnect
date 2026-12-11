import { useId } from 'react'
import Input from '../atoms/Input.jsx'

export default function FormField({ label, error, ...props }) {
  const id = useId()

  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-sm">{label}</label>
      <Input id={id} invalid={Boolean(error)} aria-describedby={error ? `${id}-error` : undefined} {...props} />
      {error && <p id={`${id}-error`} className="text-xs text-danger">{error}</p>}
    </div>
  )
}
