import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Check, Lock, Shield, Zap, CreditCard } from 'lucide-react'

function App() {
  return (
    <div className="min-h-screen bg-white">
      {/* SEÇÃO 1 - HERO */}
      <section className="bg-[#E9FAF1] py-16 md:py-24">
        <div className="container mx-auto px-4 text-center">
          <div className="animate-pulse-gentle mb-8">
            <span className="text-6xl md:text-7xl">💸</span>
          </div>

          <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold text-[#0d8a63] mb-4 max-w-5xl mx-auto leading-tight">
            Descubra para onde seu dinheiro vai e organize sua vida financeira em apenas 15 minutos
          </h1>

          <p className="text-xl md:text-2xl text-gray-700 mb-8">
            — sem planilhas.
          </p>

          <Card className="max-w-3xl mx-auto p-6 md:p-8 mb-8 border-0 rounded-[32px] bg-white" style={{ boxShadow: '0 4px 16px rgba(0,0,0,0.06)' }}>
            <p className="text-lg md:text-xl text-gray-800 leading-relaxed">
              O <span className="text-[#11A87A] font-semibold">FinanceControl</span> é o app simples, visual e automático que organiza seus gastos mesmo se você <span className="underline">nunca conseguiu se organizar antes</span>.
            </p>
          </Card>

          <div className="max-w-xs mx-auto mb-10">
            <img
              src="https://pub-c0bfb119504542e0b2e6ebc8f6b3b1df.r2.dev/user-uploads/user_377b4b7ENZFylLYlrtdiIxEJZ5G/6147edc0-c1e3-4205-8d41-5b606f873e48.jpeg"
              alt="FinanceControl App Preview"
              className="w-full h-auto rounded-2xl shadow-2xl"
            />
          </div>

          <Button
            size="lg"
            className="bg-[#11A87A] hover:bg-[#0d8a63] text-white text-lg md:text-xl px-8 md:px-12 py-6 md:py-8 rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-105"
            asChild
          >
            <a href="https://pay.hotmart.com/U104006678J?checkoutMode=10" target="_blank" rel="noopener noreferrer">
              🚀 Quero Começar Agora
            </a>
          </Button>
        </div>
      </section>

      {/* SEÇÃO 2 - DOR / PROBLEMA */}
      <section className="bg-gray-50 py-16 md:py-24">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
            😣 Você sente que seu dinheiro simplesmente… <span className="text-red-500">some?</span>
          </h2>

          <div className="max-w-4xl mx-auto space-y-6">
            <Card className="p-6 md:p-8 border-l-4 border-red-400 shadow-md hover:shadow-lg transition-shadow">
              <p className="text-lg md:text-xl text-gray-800">
                Você já tentou usar planilhas e se estressou com fórmulas, colunas e confusão?
              </p>
            </Card>

            <Card className="p-6 md:p-8 border-l-4 border-red-400 shadow-md hover:shadow-lg transition-shadow">
              <p className="text-lg md:text-xl text-gray-800">
                Você começa animado, mas no meio do caminho desiste porque tudo fica confuso demais?
              </p>
            </Card>

            <Card className="p-6 md:p-8 border-l-4 border-red-400 shadow-md hover:shadow-lg transition-shadow">
              <p className="text-lg md:text-xl text-gray-800">
                E todo mês é a mesma coisa: gasta mais do que imaginava e só percebe tarde demais?
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* SEÇÃO 3 - RESPIRA */}
      <section className="py-16 md:py-24 bg-[#EAFBF3]">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-8">
            💚 Respira.
          </h2>

          <p className="text-lg md:text-2xl text-gray-800 max-w-4xl mx-auto leading-relaxed">
            A maioria das pessoas passa por isso não por falta de esforço, mas por falta de uma <span className="font-bold underline text-[#11A87A]">ferramenta que seja realmente fácil de usar</span>.
          </p>
        </div>
      </section>

      {/* SEÇÃO 4 - A SOLUÇÃO */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
            💡 A Solução Simples e Direta
          </h2>

          <div className="max-w-4xl mx-auto space-y-6">
            <Card className="p-6 md:p-8 bg-[#11A87A] text-white shadow-xl">
              <p className="text-lg md:text-2xl text-center leading-relaxed">
                O FinanceControl organiza seus gastos automaticamente — sem fórmulas, sem planilhas, sem complicação.
              </p>
            </Card>

            <Card className="p-6 md:p-8 shadow-lg">
              <p className="text-lg md:text-xl text-gray-800 text-center">
                Em poucos dias, você começa a enxergar padrões de gastos que antes passavam despercebidos.
              </p>
            </Card>

            <Card className="p-6 md:p-8 bg-[#E6F7ED] border-2 border-[#11A87A] shadow-lg">
              <p className="text-xl md:text-2xl font-semibold text-[#11A87A] text-center">
                Essa clareza muda tudo.
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* SEÇÃO 5 - BENEFÍCIOS CONCRETOS */}
      <section className="bg-gray-50 py-16 md:py-24">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
            ⭐ Benefícios Concretos
          </h2>

          <div className="max-w-4xl mx-auto space-y-4">
            {[
              'Você sabe exatamente quanto gastou em cada categoria',
              'Você não depende mais da memória',
              'Você evita gastos impulsivos porque sempre sabe seu limite',
              'Você não precisa somar nada manualmente',
              'Você tem clareza antes de gastar — não depois',
              'Você reduz a ansiedade ao abrir extratos'
            ].map((benefit, index) => (
              <Card key={index} className="p-6 md:p-8 border-l-4 border-[#11A87A] shadow-md hover:shadow-lg transition-all hover:translate-x-2 duration-300">
                <div className="flex items-start gap-4">
                  <Check className="w-6 h-6 md:w-7 md:h-7 text-[#11A87A] flex-shrink-0 mt-1" strokeWidth={3} />
                  <p className="text-lg md:text-xl text-gray-800">
                    {benefit}
                  </p>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* SEÇÃO 6 - DEPOIMENTOS */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
            💬 O Que Nossos Usuários Dizem
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
            {[
              {
                text: 'Eu sempre tentei organizar meu dinheiro em planilhas, mas me estressava toda vez. Com o FinanceControl eu só coloco as despesas e pronto. Ele faz tudo sozinho!',
                author: 'Bruna, 22 anos'
              },
              {
                text: 'Pela primeira vez eu sei quanto posso gastar sem aperto. Agora eu tenho um limite claro, organizado e visual.',
                author: 'Matheus, 24 anos'
              },
              {
                text: 'Desistia sempre no terceiro dia. Com o FinanceControl é tudo automático e visual. Em 5 minutos entendi tudo.',
                author: 'Camila, 27 anos'
              },
              {
                text: 'Eu tinha muito gasto invisível. Identifiquei mais de R$ 500 por mês só com o app.',
                author: 'Lucas, 32 anos'
              },
              {
                text: 'Eu não gosto de números, mas aqui é tudo tão visual que até eu consigo.',
                author: 'Dani, 19 anos'
              }
            ].map((testimonial, index) => (
              <Card key={index} className="p-6 md:p-8 shadow-lg hover:shadow-xl transition-shadow">
                <div className="flex gap-1 mb-4 justify-center">
                  {[...Array(5)].map((_, i) => (
                    <span key={i} className="text-yellow-500 text-xl">⭐</span>
                  ))}
                </div>
                <p className="text-gray-800 mb-4 leading-relaxed">
                  "{testimonial.text}"
                </p>
                <p className="text-[#11A87A] font-semibold text-center">
                  — {testimonial.author}
                </p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* SEÇÃO 7 - OFERTA ESPECIAL */}
      <section className="py-16 md:py-24 bg-gradient-to-br from-[#1DD19F] to-[#0d8a63]">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-8">
            ⏳ Oferta Especial de Lançamento
          </h2>

          <p className="text-lg md:text-xl text-white mb-12">
            📌 Preço exclusivo para os primeiros 100 usuários.
          </p>

          <Card className="max-w-2xl mx-auto p-10 md:p-14 pb-12 md:pb-16 bg-white rounded-[20px] border border-[#E3E3E3]" style={{ boxShadow: '0 4px 16px rgba(0,0,0,0.1)' }}>
            <div className="mb-6">
              <p className="text-gray-500 text-xl md:text-2xl line-through mb-2">
                R$ 67,00
              </p>
              <p className="text-[#11A87A] text-5xl md:text-7xl font-bold">
                R$ 37,00
              </p>
            </div>

            <Button
              size="lg"
              className="bg-[#11A87A] hover:bg-[#0d8a63] text-white text-lg md:text-xl px-8 md:px-12 py-6 md:py-8 rounded-3xl shadow-xl transition-all duration-200 transform hover:scale-[1.03] hover:shadow-2xl mb-6 flex items-center justify-center gap-2 mx-auto"
              asChild
            >
              <a href="https://pay.hotmart.com/U104006678J?checkoutMode=10" target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2">
                <Lock className="w-5 h-5" />
                Quero Começar Agora
              </a>
            </Button>

            <p className="text-gray-600 text-base md:text-lg">
              Se ainda estiver R$ 37,00, aproveite agora — esse valor é temporário.
            </p>
          </Card>
        </div>
      </section>

      {/* SEÇÃO 8 - IMAGINE ISSO */}
      <section className="py-16 md:py-24 bg-[#F5F3FF]">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-12">
            ✨ Imagine isso…
          </h2>

          <Card className="max-w-3xl mx-auto p-8 md:p-12 border-2 border-purple-200 shadow-xl">
            <p className="text-lg md:text-2xl text-gray-800 leading-relaxed mb-6">
              Imagine abrir seu aplicativo do banco e finalmente entender para onde seu dinheiro está indo…
            </p>

            <div className="space-y-3 text-xl md:text-2xl font-semibold">
              <p>Sem culpa.</p>
              <p>Sem confusão.</p>
              <p>Sem planilhas.</p>
            </div>

            <p className="text-lg md:text-2xl text-gray-800 leading-relaxed mt-6">
              Apenas clareza, controle e leveza financeira.
            </p>
          </Card>
        </div>
      </section>

      {/* SEÇÃO 9 - CHAMADA FINAL */}
      <section className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-8">
            🟢 Chamada Final
          </h2>

          <p className="text-xl md:text-2xl text-gray-800 mb-8">
            👉 Clique no botão abaixo e comece sua organização financeira agora mesmo.
          </p>

          <Button
            size="lg"
            className="bg-[#11A87A] hover:bg-[#0d8a63] text-white text-xl md:text-2xl px-12 py-8 rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-105 mb-8"
            asChild
          >
            <a href="https://pay.hotmart.com/U104006678J?checkoutMode=10" target="_blank" rel="noopener noreferrer">
              🚀 Quero Começar Agora
            </a>
          </Button>

          <div className="flex flex-wrap justify-center items-center gap-6 md:gap-8 text-gray-600 text-sm md:text-base">
            <div className="flex items-center gap-2">
              <Shield className="w-5 h-5 text-[#11A87A]" />
              <span>Pagamento seguro</span>
            </div>
            <div className="flex items-center gap-2">
              <Zap className="w-5 h-5 text-[#11A87A]" />
              <span>Acesso imediato</span>
            </div>
            <div className="flex items-center gap-2">
              <CreditCard className="w-5 h-5 text-[#11A87A]" />
              <span>Dados protegidos</span>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-gray-900 text-white py-8 text-center">
        <p className="text-sm md:text-base">
          © 2026 FinanceControl - Todos os direitos reservados
        </p>
      </footer>
    </div>
  )
}

export default App
