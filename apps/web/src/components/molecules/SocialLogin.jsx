import SocialButton from '../atoms/SocialButton.jsx'

export default function SocialLogin({ onSelect }) {
  return (
    <section aria-label="Outras formas de entrar" className="mt-6 min-[900px]:-mx-3">
      <div className="flex items-center gap-3 text-center text-xs whitespace-nowrap">
        <span className="h-px flex-1 bg-muted/70" aria-hidden="true" />
        <p>ou entre com outras contas</p>
        <span className="h-px flex-1 bg-muted/70" aria-hidden="true" />
      </div>
      <div className="mt-2 flex justify-center gap-2">
        <SocialButton provider="GitHub" image="/images/Ícones/PNG/Github.png" onClick={() => onSelect('GitHub')}>Github</SocialButton>
        <SocialButton provider="Google" image="/images/Ícones/PNG/Google.png" onClick={() => onSelect('Google')}>Gmail</SocialButton>
      </div>
    </section>
  )
}
