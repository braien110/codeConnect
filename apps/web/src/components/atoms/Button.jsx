export default function Button({ children, type = 'button', ...props }) {
  return (
    <button
      type={type}
      className="flex max-[899px]:min-h-11 min-h-10 w-full items-center justify-center gap-2 rounded-md bg-accent px-4 py-2 text-sm font-semibold text-ink transition-colors hover:bg-accent/85 disabled:cursor-wait disabled:opacity-60 motion-reduce:transition-none"
      {...props}
    >
      {children}
    </button>
  )
}
