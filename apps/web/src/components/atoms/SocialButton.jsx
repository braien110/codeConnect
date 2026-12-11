export default function SocialButton({ provider, image, children, onClick }) {
  return (
    <button
      type="button"
      aria-label={`Entrar com ${provider}`}
      onClick={onClick}
      className="flex min-w-10 flex-col items-center gap-1 rounded-sm text-[0.625rem] transition-opacity hover:opacity-75 motion-reduce:transition-none"
    >
      <span className="flex h-7 items-center justify-center" aria-hidden="true">
        <img src={image} alt="" className={provider === 'Google' ? 'size-[1.375rem] object-contain' : 'size-[1.625rem] object-contain'} />
      </span>
      {children}
    </button>
  )
}
