const HOW_IT_WORKS_STEPS = [
  {
    id: "01",
    title: "Inscrição de conteúdo base na IA",
    description:
      "O processo começa com a coleta de dados, pesquisas e materiais de UX, que servem como fonte primária de conhecimento para o fluxo com a Ana.",
  },
  {
    id: "02",
    title: "Interpretação cognitiva",
    description:
      "O sistema analisa e interpreta o conteúdo com profundidade, construindo entendimentos ricos e contextualizados sobre o comportamento humano.",
  },
  {
    id: "03",
    title: "Geração de personas e simulações",
    description:
      "Com base na interpretação, a Ana gera personas realistas, cenários e simulações para guiar decisões de design e estratégias de produto.",
  },
  {
    id: "04",
    title: "Refinamento contínuo",
    description:
      "Cada interação alimenta novos aprendizados. A IA ajusta e refina os modelos para manter o conhecimento vivo e conectado com o time.",
  },
];

export function HowItWorksSection() {
  return (
    <div className="grid gap-12 lg:grid-cols-[minmax(0,320px)_minmax(0,1fr)] xl:gap-16">
      <div className="flex flex-col justify-between gap-8">
        <div className="flex flex-col gap-3">
          <span className="typo-overline uppercase tracking-[0.16em] text-[var(--purple)]">
            O que está por trás da nossa metodologia?
          </span>
          <h3 className="typo-h4 text-[var(--dark-charcoal)]">
            Unimos pesquisa, design e inteligência artificial para compreender o comportamento humano em profundidade.
          </h3>
        </div>
        <p className="typo-body-1 text-[var(--outer-space)]">
          A Ana foi criada para traduzir dados complexos em narrativas claras. Nosso método combina frameworks consagrados,
          interpretação assistida por IA e colaboração ativa com equipes de produto.
        </p>
      </div>
      <div className="flex flex-col gap-10">
        <h3 className="typo-h2 max-w-3xl text-[var(--dark-charcoal)]">
          Somos um projeto que
          <span className="block">
            <span className="bg-[--brand-gradient] bg-clip-text text-transparent">
              mergulha fundo no raciocínio humano
            </span>{" "}
            e traduz esse pensamento em inteligência aplicada ao design.
          </span>
        </h3>
        <div className="relative">
          <div className="flex snap-x gap-4 overflow-x-auto pb-3 pr-8 sm:pr-12 xl:overflow-visible xl:pr-0">
            {HOW_IT_WORKS_STEPS.map((step) => (
              <article
                key={step.id}
                className="flex min-w-[260px] max-w-[300px] snap-start flex-col gap-4 rounded-3xl border border-[var(--platinum)] bg-white p-6 shadow-[0_18px_40px_rgba(15,23,42,0.08)]"
              >
                <header className="flex items-start gap-4">
                  <span className="typo-h3 text-[var(--purple)]">{step.id}</span>
                  <h4 className="typo-h6 text-[var(--dark-charcoal)]">{step.title}</h4>
                </header>
                <p className="typo-body-2 text-[var(--outer-space)]">{step.description}</p>
              </article>
            ))}
          </div>
          <div className="pointer-events-none absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-white to-transparent xl:hidden" />
        </div>
      </div>
    </div>
  );
}
