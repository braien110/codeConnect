export default function AccountPage({ user, onLogout }) {
  return (
    <main className="flex min-h-screen items-center justify-center bg-graphite px-6 py-12">
      <section className="w-full max-w-lg rounded-lg bg-dark-gray p-8">
        <h1 className="text-2xl font-semibold text-green-accent">CodeConnect</h1>
        <p className="mt-6 text-lg">Olá, {user.name}!</p>
        <p className="mt-2 text-sm text-light-gray">{user.email}</p>
        <button type="button" onClick={onLogout} className="mt-8 rounded-md bg-green-accent px-5 py-2 text-sm font-semibold text-petroleum hover:bg-green-accent/85">
          Sair
        </button>
      </section>
    </main>
  )
}
