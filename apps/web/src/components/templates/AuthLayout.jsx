export default function AuthLayout({ banner, bannerAlt, children }) {
  return (
    <main className="relative isolate flex min-h-svh items-start justify-center overflow-hidden bg-canvas px-5 py-12 min-[900px]:pt-[16.5vh] min-[900px]:pb-16">
      <img src="/images/Imagens Gerais/Símbolo.svg" alt="" aria-hidden="true" className="pointer-events-none absolute top-0 left-[7.8%] -z-10 w-[20.25rem] max-[899px]:w-40" />
      <img src="/images/Imagens Gerais/Símbolo.svg" alt="" aria-hidden="true" className="pointer-events-none absolute right-[7%] bottom-[2%] -z-10 w-[20.25rem] max-[899px]:w-40" />
      <div className="grid w-full max-w-md gap-8 rounded-3xl bg-panel p-7 min-[900px]:relative min-[900px]:left-[0.375rem] min-[900px]:w-[49.25rem] min-[900px]:max-w-none min-[900px]:grid-cols-[20.25rem_1fr] min-[900px]:gap-[3.375rem] min-[900px]:rounded-[1.625rem] min-[900px]:pl-[3.75rem] min-[900px]:pr-24 min-[900px]:pt-[2.6875rem] min-[900px]:pb-12">
        <img src={banner} alt={bannerAlt} className="hidden h-full min-h-[31.25rem] w-full object-cover min-[900px]:block" />
        <div className="min-w-0 self-center">{children}</div>
      </div>
    </main>
  )
}
