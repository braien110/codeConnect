export default function Button({ children, type = 'button', variant = 'default', className = '', ...props }) {
  return (
    <button
      type={type}
      className={`flex w-full items-center justify-center gap-2 bg-green-accent px-4 font-semibold text-petroleum transition-colors hover:bg-green-accent/85 disabled:cursor-wait disabled:opacity-60 motion-reduce:transition-none ${variant === 'register' ? 'min-h-[3.25rem] rounded-lg py-3 text-lg' : 'min-h-10 rounded-md py-2 text-sm max-[899px]:min-h-11'} ${className}`}
      {...props}
    >
      {children}
    </button>
  )
}
