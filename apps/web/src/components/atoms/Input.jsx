export default function Input({ invalid = false, ...props }) {
  return (
    <input
      aria-invalid={invalid || undefined}
      className="max-[899px]:h-11 max-[899px]:text-base h-8 w-full rounded-sm border border-transparent bg-field px-3 text-xs text-canvas placeholder:text-canvas/75 focus:border-accent focus:outline-2 focus:outline-offset-2 focus:outline-accent aria-invalid:border-danger"
      {...props}
    />
  )
}
