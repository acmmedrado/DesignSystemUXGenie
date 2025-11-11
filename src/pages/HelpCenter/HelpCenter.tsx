import { Link } from "react-router-dom";

import { AppLayout } from "@/layouts/AppLayout";

const sections = [
  {
    id: "personas",
    title: "O que são personas?",
    description:
      "Personas são representações semi-fictícias de usuários reais construídas a partir de dados qualitativos e quantitativos. Elas sintetizam comportamentos, motivações e dores recorrentes para orientar o design centrado no usuário.",
    topics: [
      "Representam padrões observados em pesquisas com usuários reais",
      "Guiam decisões de produto e comunicação com foco em necessidades reais",
      "Facilitam o alinhamento entre equipes multidisciplinares",
    ],
  },
  {
    id: "journey-mapping",
    title: "O que é mapeamento de experiência?",
    description:
      "O mapeamento de experiência (ou jornada do usuário) descreve a sequência de etapas que uma persona percorre para atingir um objetivo. Ele evidencia emoções, pontos de dor e oportunidades em cada interação com o produto ou serviço.",
    topics: [
      "Visualiza a experiência ponta a ponta sob a perspectiva da persona",
      "Identifica fricções que impactam a satisfação do usuário",
      "Revela oportunidades para inovação e melhorias",
    ],
  },
  {
    id: "dados",
    title: "Como o GenieUX utiliza dados na geração de insights?",
    description:
      "O GenieUX combina aprendizado de máquina com insumos fornecidos pelos pesquisadores para gerar personas, jornadas e artefatos personalizados. Quanto mais contextos e evidências são incluídos, mais relevantes se tornam os resultados.",
    topics: [
      "Integra informações do projeto, entrevistas e experimentos",
      "Analisa padrões comportamentais para sugerir narrativas realistas",
      "Atualiza automaticamente os artefatos quando novos dados são carregados",
    ],
  },
];

export function HelpCenter() {
  return (
    <AppLayout>
      <article className="mx-auto flex w-full max-w-5xl flex-col gap-12 py-6 text-[var(--dark-charcoal)]">
        <header className="flex flex-col gap-4 text-center">
          <span className="typo-label text-[var(--tiffany-blue)] uppercase">Central de conhecimento</span>
          <h1 className="typo-h4 sm:typo-h3 text-balance text-[var(--dark-charcoal)]">
            Entenda como personas e jornadas impulsionam seus projetos
          </h1>
          <p className="typo-body-1 text-[var(--manatee)]">
            Reunimos conceitos essenciais para apoiar a tomada de decisão baseada em dados e transformar descobertas em experiências memoráveis.
          </p>
        </header>

        <nav aria-label="Atalhos do conteúdo" className="rounded-[12px] border border-[var(--platinum)] bg-white p-6">
          <p className="typo-subtitle-2 mb-3 text-[var(--independence)]">Acesse rapidamente:</p>
          <ul className="grid gap-3 sm:grid-cols-2">
            {sections.map((section) => (
              <li key={section.id}>
                <a
                  href={`#${section.id}`}
                  className="flex h-full items-center justify-between rounded-[10px] border border-transparent bg-[var(--ghost-white)] px-4 py-3 text-left transition hover:border-[var(--tiffany-blue)] hover:bg-white"
                >
                  <span className="typo-body-2 font-medium text-[var(--dark-charcoal)]">{section.title}</span>
                  <span aria-hidden className="typo-body-2 text-[var(--tiffany-blue)]">→</span>
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex flex-col gap-12">
          {sections.map((section) => (
            <section key={section.id} id={section.id} className="scroll-mt-28 rounded-[16px] border border-[var(--platinum)] bg-white p-6 sm:p-8 shadow-sm">
              <h2 className="typo-h5 sm:typo-h4 mb-3 text-[var(--dark-charcoal)]">{section.title}</h2>
              <p className="typo-body-1 text-[var(--independence)] mb-4">{section.description}</p>
              <ul className="flex list-disc flex-col gap-2 pl-5 text-[var(--dark-charcoal)]">
                {section.topics.map((topic) => (
                  <li key={topic} className="typo-body-2 leading-relaxed">{topic}</li>
                ))}
              </ul>
            </section>
          ))}
        </div>

        <footer className="rounded-[16px] border border-[var(--platinum)] bg-[var(--ghost-white)] p-6 text-center">
          <h2 className="typo-h5 mb-3 text-[var(--dark-charcoal)]">Pronto para dar o próximo passo?</h2>
          <p className="typo-body-2 mx-auto mb-4 max-w-2xl text-[var(--independence)]">
            Explore as personas do seu projeto, gere novas jornadas e teste hipóteses colaborando com sua equipe dentro do GenieUX.
          </p>
          <Link to="/projetos" className="btn btn--square btn--degrade inline-flex">
            <span className="btn__label">Voltar aos projetos</span>
          </Link>
        </footer>
      </article>
    </AppLayout>
  );
}
