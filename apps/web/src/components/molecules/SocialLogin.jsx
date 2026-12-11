import SocialButton from '../atoms/SocialButton.jsx'

export default function SocialLogin({ onSelect, variant = 'default' }) {
  return (
    <section aria-label="Outras formas de entrar" className={variant === 'register' ? 'mt-8' : 'mt-6 min-[900px]:-mx-3'}>
      <div className="flex items-center gap-3 text-center text-xs leading-normal whitespace-nowrap min-[900px]:gap-4 min-[900px]:text-sm">
        <span className="h-px flex-1 bg-light-gray/70" aria-hidden="true" />
        <p>ou entre com outras contas</p>
        <span className="h-px flex-1 bg-light-gray/70" aria-hidden="true" />
      </div>
      <div className={`mt-2 flex justify-center ${variant === 'register' ? 'gap-6' : 'gap-2 min-[900px]:gap-6'}`}>
        <SocialButton variant={variant} provider="GitHub" image="/images/Ícones/PNG/Github.png" onClick={() => onSelect('GitHub')}>Github</SocialButton>
        <SocialButton variant={variant} provider="Google" image="/images/Ícones/PNG/Google.png" onClick={() => onSelect('Google')}>Gmail</SocialButton>
      </div>
    </section>
  )
}
