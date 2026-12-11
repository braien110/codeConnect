export default function AuthLayout({ banner, bannerAlt, variant = 'login', children }) {
  const isRegister = variant === 'register'
  return (
    <main className={`relative isolate flex min-h-svh items-start justify-center overflow-hidden bg-graphite px-5 ${isRegister ? 'py-14 min-[700px]:py-20 xl:pt-[max(4rem,calc((100svh-49.6875rem)/2-3.6875rem))] xl:pb-16' : 'py-12 min-[900px]:pt-[16.5vh] min-[900px]:pb-16'}`}>
      <img src="/images/Imagens Gerais/Símbolo.svg" alt="" aria-hidden="true" className={`pointer-events-none absolute top-0 -z-10 ${isRegister ? 'left-[7.4%] w-[25.4375rem] max-[899px]:w-40' : 'left-[7.8%] w-[20.25rem] max-[899px]:w-40'}`} />
      <img src="/images/Imagens Gerais/Símbolo.svg" alt="" aria-hidden="true" className={`pointer-events-none absolute -z-10 ${isRegister ? 'right-[7.4%] bottom-0 w-[25.4375rem] max-[899px]:w-40' : 'right-[7%] bottom-[2%] w-[20.25rem] max-[899px]:w-40'}`} />
      <div className={isRegister ? 'grid w-full max-w-[22.5rem] gap-8 rounded-2xl border border-graphite bg-dark-gray p-4 min-[700px]:max-w-[40.5rem] min-[700px]:rounded-[2rem] min-[700px]:p-[3.5rem] xl:max-w-[62.25rem] xl:grid-cols-[25.4375rem_25.625rem] xl:items-center xl:justify-between xl:px-[4.875rem] xl:py-[3.5rem] xl:gap-0' : 'grid w-full max-w-md gap-8 rounded-3xl bg-dark-gray p-7 min-[900px]:relative min-[900px]:left-[0.375rem] min-[900px]:w-[49.25rem] min-[900px]:max-w-none min-[900px]:grid-cols-[20.25rem_1fr] min-[900px]:gap-[3.375rem] min-[900px]:rounded-[1.625rem] min-[900px]:pl-[3.75rem] min-[900px]:pr-24 min-[900px]:pt-[2.6875rem] min-[900px]:pb-12'}>
        <img src={banner} alt={bannerAlt} className={isRegister ? 'h-[22.5rem] w-full object-cover min-[700px]:h-[25.9375rem] xl:h-[42.1875rem]' : 'hidden h-full min-h-[31.25rem] w-full object-cover min-[900px]:block'} />
        <div className={isRegister ? 'min-w-0 self-center xl:px-8' : 'min-w-0 self-center'}>{children}</div>
      </div>
    </main>
  )
}
