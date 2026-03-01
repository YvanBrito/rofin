import Link from 'next/link'
import Image from 'next/image'

export default function HomePage() {
  return (
    <>
      <header className="flex justify-between px-[15vw] items-center p-4 bg-blue-100">
        <h1 className="text-center text-blue-700 text-5xl font-bold">Rofin</h1>
        <Link
          href="/login"
          className="bg-blue-500 text-white px-4 py-2 rounded"
        >
          Entrar
        </Link>
      </header>
      <main className="bg-blue-100">
        <section className="flex flex-col lg:flex-row justify-center items-center min-h-screen px-[15vw] pb-[200px]">
          <div className="lg:w-3xl">
            <p className="text-black text-3xl lg:text-5xl font-bold mt-4 slide-in-left slide-delay-1">
              Seu <span className="text-blue-700">assistente</span> definitivo
              para <span className="text-blue-700">gerenciar</span> suas
              finanças pessoais e trazer a{' '}
              <span className="text-blue-700">tranquilidade</span> que você
              sonha na sua vida.
            </p>
            <p className="lg:text-2xl font-bold mt-4 slide-in-left slide-delay-1">
              Seu problema não é ganhar pouco, mas analisar melhor onde aplicar
              seu dinheiro
            </p>
            <Link
              href="/login"
              className="inline-block bg-blue-500 text-[1.2rem] text-white px-4 py-2 rounded my-4  slide-in-left slide-delay-2"
            >
              Começar teste de 30 dias grátis
            </Link>
          </div>
          <Image
            src="/notebook-dashboard.png"
            alt="rofin"
            width={700}
            height={700}
            className="slide-in-right slide-delay-3"
          />
        </section>
        {/* <section>
          <h2>Benefícios</h2>
        </section>
        <section>
          <h2>Depoimentos</h2>
        </section>
        <section>
          <h2>Planos</h2>
        </section> */}
      </main>
      <footer className="flex justify-center px-[15vw] items-center p-4 bg-blue-100">
        <span>Rofin. Todos os direitos reservados.</span>
      </footer>
    </>
  )
}
