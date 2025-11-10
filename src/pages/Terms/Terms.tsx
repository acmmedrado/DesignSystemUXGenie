import { Layout } from "@/pages/Login/Layout";

const SECTIONS = [
  {
    title: "1. Introdução",
    content:
      "Estes Termos de Uso regulam o acesso e a utilização das plataformas e serviços oferecidos pela GenieUX. Ao criar uma conta ou utilizar nossos produtos, você concorda com as condições descritas neste documento.",
  },
  {
    title: "2. Elegibilidade",
    content:
      "Para utilizar o GenieUX, você precisa ter pelo menos 18 anos e possuir vínculo com uma instituição de ensino ou empresa parceira. Reservamo-nos o direito de suspender contas que não atendam a esse critério.",
  },
  {
    title: "3. Uso aceitável",
    content:
      "Utilize a plataforma de maneira ética, sem infringir leis ou direitos de terceiros. É proibido compartilhar conteúdos maliciosos, violar a privacidade de outros usuários ou tentar obter acesso não autorizado a dados e sistemas do GenieUX.",
  },
  {
    title: "4. Conteúdos e propriedade intelectual",
    content:
      "Todo conteúdo gerado pelos usuários permanece de responsabilidade dos próprios usuários. O GenieUX detém os direitos sobre suas marcas, identidades visuais e tecnologias proprietárias. Qualquer uso não autorizado é proibido.",
  },
  {
    title: "5. Privacidade e segurança",
    content:
      "Tratamos seus dados pessoais conforme a nossa Política de Privacidade. Recomendamos que você utilize senhas fortes e mantenha suas credenciais em sigilo para proteger sua conta.",
  },
  {
    title: "6. Atualizações destes termos",
    content:
      "Podemos atualizar estes Termos periodicamente. Avisaremos sobre mudanças relevantes pelos canais cadastrados e continuaremos oferecendo acesso às versões anteriores para referência.",
  },
  {
    title: "7. Contato",
    content:
      "Em caso de dúvidas ou solicitações relacionadas a estes Termos, entre em contato com nossa equipe pelo e-mail suporte@genieux.app.",
  },
] as const;

export function Terms() {
  return (
    <Layout>
      <section className="mx-auto w-full max-w-3xl rounded-[16px] border border-[#D8DCE1] bg-white p-8 shadow-sm">
        <header className="mb-8 space-y-3 text-center">
          <h1 className="text-3xl font-semibold text-[#1F2733]">
            Termos e Condições de Uso
          </h1>
          <p className="text-sm text-[#4F5B69]">
            Leia atentamente este documento antes de continuar utilizando o GenieUX.
          </p>
        </header>

        <div className="space-y-6 text-left text-[#323333]">
          {SECTIONS.map((section) => (
            <article key={section.title} className="space-y-2">
              <h2 className="text-lg font-semibold text-[#1F2733]">
                {section.title}
              </h2>
              <p className="text-sm leading-relaxed text-[#4F5B69]">
                {section.content}
              </p>
            </article>
          ))}
        </div>
      </section>
    </Layout>
  );
}
