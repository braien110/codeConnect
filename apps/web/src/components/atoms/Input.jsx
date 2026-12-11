export default function Input({ invalid = false, variant = 'default', ...props }) {
  return (
    <input
      aria-invalid={invalid || undefined}
      className={`w-full border border-transparent bg-medium-gray text-graphite placeholder:text-petroleum focus:border-green-accent focus:outline-2 focus:outline-offset-2 focus:outline-green-accent aria-invalid:border-error ${variant === 'register' ? 'h-10 rounded-sm px-4 text-sm max-[899px]:h-11 max-[899px]:text-base' : 'h-8 rounded-sm px-3 text-xs max-[899px]:h-11 max-[899px]:text-base'}`}
      {...props}
    />
  )
}
