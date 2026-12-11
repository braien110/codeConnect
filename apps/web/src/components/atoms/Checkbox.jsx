import { CheckIcon } from '@phosphor-icons/react'

export default function Checkbox({ children, variant = 'default', ...props }) {
  return (
    <label className={`flex cursor-pointer items-center text-light-gray ${variant === 'register' ? 'gap-2 text-sm text-medium-gray' : 'gap-1.5 text-xs'}`}>
      <span className={`relative flex shrink-0 items-center justify-center ${variant === 'register' ? 'size-6' : 'size-5 min-[900px]:size-[1.125rem]'}`}>
        <input type="checkbox" className={`peer size-full cursor-pointer appearance-none bg-transparent ${variant === 'register' ? 'rounded-sm border-2 border-medium-gray' : 'rounded-xs border border-light-gray'}`} {...props} />
        <CheckIcon size={variant === 'register' ? '1rem' : '100%'} aria-hidden="true" className="pointer-events-none absolute text-green-accent opacity-0 peer-checked:opacity-100" />
      </span>
      {children}
    </label>
  )
}
