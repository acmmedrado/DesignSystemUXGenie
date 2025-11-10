import { Layout } from "@/pages/Login/Layout";

const SECTIONS = [
  {
    title: "1. Dados coletados",
    content:
      "Coletamos informações cadastrais, como nome, e-mail institucional e dados profissionais inseridos voluntariamente. Também registramos métricas de navegação para aprimorar a experiência de uso.",
  },
  {
    title: "2. Finalidade do tratamento",
    content:
      "Os dados são utilizados para autenticar usuários, personalizar recursos, possibilitar análises colaborativas e enviar comunicações institucionais relevantes ao GenieUX.",
  },
  {
    title: "3. Compartilhamento de dados",
    content:
      "Não vendemos informações pessoais. Compartilhamos dados apenas com parceiros essenciais para prover o serviço, sempre sob acordos de confidencialidade e em conformidade com a legislação vigente.",
  },
  {
    title: "4. Segurança",
    content:
      "Empregamos práticas de segurança como criptografia, monitoramento e controles de acesso para proteger seus dados contra acessos não autorizados, alterações e destruição.",
  },
  {
    title: "5. Direitos dos titulares",
    content:
      "Você pode solicitar acesso, correção, exclusão ou portabilidade de seus dados, bem como revogar consentimentos concedidos. Entre em contato para exercer esses direitos.",
  },
  {
    title: "6. Retenção",
    content:
      "Manteremos suas informações apenas pelo tempo necessário para cumprir as finalidades descritas ou até que seja solicitada a exclusão, observando obrigações legais.",
  },
  {
    title: "7. Contato do encarregado",
    content:
      "Para dúvidas sobre privacidade ou solicitações relacionadas à LGPD, escreva para privacidade@genieux.app.",
  },
] as const;

export function PrivacyPolicy() {
  return (
    <Layout>
      <section className="mx-auto w-full max-w-3xl rounded-[16px] border border-[#D8DCE1] bg-white p-8 shadow-sm">
        <header className="mb-8 space-y-3 text-center">
          <h1 className="text-3xl font-semibold text-[#1F2733]">
            Política de Privacidade
          </h1>
          <p className="text-sm text-[#4F5B69]">
            Este documento explica como tratamos os dados pessoais coletados pelo GenieUX.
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
