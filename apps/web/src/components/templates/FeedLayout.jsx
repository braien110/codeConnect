const logo = '/images/Logo/Logo_small.svg'
const iconPath = (name) => `/images/Ícones/SVG/${name}`

export default function FeedLayout({ children, user, onNavigate, onLogout }) {
  const menu = [
    { label: 'Feed', icon: 'feed (1).svg', path: '/' },
    { label: 'Perfil', icon: 'account_circle.svg', path: user ? '/perfil' : '/login' },
    { label: 'Sobre nós', icon: 'info (1).svg', path: '/sobre' },
  ]

  return <main className="min-h-screen bg-graphite px-4 pb-24 pt-6 text-offwhite lg:px-8 lg:py-14">
    <div className="mx-auto flex max-w-300 flex-col gap-8 lg:flex-row lg:items-start lg:gap-6">
      <aside className="flex shrink-0 flex-col items-center gap-6 lg:min-h-217 lg:w-44 lg:gap-16 lg:rounded-lg lg:bg-dark-gray lg:px-4 lg:py-10">
        <button type="button" onClick={() => onNavigate('/')} aria-label="Ir para o feed"><img src={logo} alt="CodeConnect" className="h-10 w-32" /></button>
        <button type="button" onClick={() => onNavigate(user ? '/publicar' : '/login')} className="rounded-lg border border-green-accent px-4 py-3 text-green-accent hover:bg-petroleum lg:w-full">Publicar</button>
        <nav aria-label="Menu principal" className="fixed inset-x-0 bottom-0 z-20 flex justify-around bg-dark-gray px-2 py-3 lg:static lg:w-full lg:flex-col lg:items-center lg:gap-8 lg:bg-transparent lg:p-0">
          {menu.map(({ label, icon, path }) => <button key={label} type="button" onClick={() => onNavigate(path)} className="flex flex-col items-center gap-1 text-xs text-light-gray hover:text-offwhite lg:text-base"><img src={iconPath(icon)} alt="" className="size-6" /><span>{label}</span></button>)}
          <button type="button" onClick={user ? onLogout : () => onNavigate('/login')} className="flex flex-col items-center gap-1 text-xs text-light-gray hover:text-offwhite lg:text-base"><img src={iconPath(user ? 'logout.svg' : 'login.svg')} alt="" className="size-6" /><span>{user ? 'Sair' : 'Login'}</span></button>
        </nav>
      </aside>
      <div className="min-w-0 flex-1">{children}</div>
    </div>
  </main>
}
