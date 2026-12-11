export default function SocialButton({ provider, image, children, onClick, variant = 'default' }) {
  return (
    <button
      type="button"
      aria-label={`Entrar com ${provider}`}
      onClick={onClick}
      className="flex min-w-10 flex-col items-center gap-1 rounded-sm text-xs leading-normal transition-opacity hover:opacity-75 motion-reduce:transition-none"
    >
      <span className={`flex items-center justify-center ${variant === 'register' ? 'h-8' : 'h-7'}`} aria-hidden="true">
        <img src={image} alt="" className={variant === 'register' ? (provider === 'Google' ? 'size-7 object-contain' : 'size-8 object-contain') : (provider === 'Google' ? 'size-[1.375rem] object-contain' : 'size-[1.625rem] object-contain')} />
      </span>
      {children}
    </button>
  )
}
