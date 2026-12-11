import { CheckIcon } from '@phosphor-icons/react'

export default function Checkbox({ children, ...props }) {
  return (
    <label className="flex cursor-pointer items-center gap-1.5 text-xs text-muted">
      <span className="relative flex size-5 shrink-0 items-center justify-center min-[900px]:size-[1.125rem]">
        <input type="checkbox" className="peer size-full cursor-pointer appearance-none rounded-xs border border-muted bg-transparent" {...props} />
        <CheckIcon size="100%" aria-hidden="true" className="pointer-events-none absolute text-accent opacity-0 peer-checked:opacity-100" />
      </span>
      {children}
    </label>
  )
}
