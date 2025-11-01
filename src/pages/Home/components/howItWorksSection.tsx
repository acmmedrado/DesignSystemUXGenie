import { useRef } from "react";

import IcoArrowLeftVariant from "@/design-system/icons/IcoArrowLeftVariant";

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
  const scrollContainerRef = useRef<HTMLDivElement | null>(null);

  const handleScroll = (direction: "left" | "right") => {
    const container = scrollContainerRef.current;

    if (!container) return;

    const offset = direction === "left" ? -320 : 320;
    container.scrollBy({ left: offset, behavior: "smooth" });
  };

  return (
    <div className="grid gap-12 lg:grid-cols-[minmax(0,320px)_minmax(0,1fr)] xl:gap-16">
      <div className="flex flex-col justify-between gap-8">
        <div className="flex flex-col gap-3">
          <span className="typo-overline uppercase tracking-[0.16em] text-[var(--purple)]">
            O que está por trás da nossa metodologia?
          </span>
          <p
            className="max-w-sm"
            style={{
              color: "var(--basic-323333, #323333)",
              fontFamily: "Montserrat",
              fontSize: "16.839px",
              fontStyle: "normal",
              fontWeight: 400,
              lineHeight: "130%",
              letterSpacing: "0.025px",
            }}
          >
            Unimos pesquisa, design e inteligência artificial para compreender o comportamento humano em profundidade.
          </p>
        </div>
        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={() => handleScroll("left")}
            aria-label="Ver etapa anterior"
            className="flex h-12 w-12 items-center justify-center rounded-full border border-[var(--platinum)] text-[var(--purple)] transition-colors hover:bg-[var(--purple)] hover:text-white"
          >
            <IcoArrowLeftVariant size={24} strokeWidth={1.5} />
          </button>
          <button
            type="button"
            onClick={() => handleScroll("right")}
            aria-label="Ver próxima etapa"
            className="flex h-12 w-12 items-center justify-center rounded-full border border-[var(--platinum)] text-[var(--purple)] transition-colors hover:bg-[var(--purple)] hover:text-white"
          >
            <IcoArrowLeftVariant
              size={24}
              strokeWidth={1.5}
              className="rotate-180 transform"
            />
          </button>
        </div>
      </div>
      <div className="flex flex-col gap-10">
        <div className="flex flex-col gap-2">
          <span className="typo-h4 text-[var(--dark-charcoal)]">Somos um projeto que</span>
          <span
            style={{
              background: "var(--Degrade, linear-gradient(90deg, #9124FF 4.27%, #FF6682 63.34%, #F2E461 113.12%))",
              backgroundClip: "text",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              fontFamily: "Poppins",
              fontSize: "42px",
              fontStyle: "normal",
              fontWeight: 700,
              lineHeight: "111%",
              letterSpacing: "0.063px",
            }}
          >
            mergulha fundo no raciocínio humano e traduz esse pensamento em inteligência aplicada ao design.
          </span>
        </div>
        <div className="relative">
          <div
            ref={scrollContainerRef}
            className="flex snap-x gap-4 overflow-x-auto pb-3 pr-8 sm:pr-12 xl:overflow-visible xl:pr-0"
          >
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
