import React from "react";

const HOW_IT_WORKS_STEPS = [
  {
    id: "01",
    title: "Inscrição de conteúdo base na IA",
    description:
      "O processo começa com a entrada de dados de pesquisa. Textos, entrevistas ou observações de UX, que servirão como base cognitiva para a IA.",
  },
  {
    id: "02",
    title: "Interpretação cognitiva",
    description:
      "O sistema analisa o conteúdo, identifica padrões e traduz informações em percepções sobre comportamento e motivação do usuário.",
  },
  {
    id: "03",
    title: "Geração de personas e simulações",
    description:
      "Com base na interpretação, a IA cria personas dinâmicas e executa simulações de uso, antecipando respostas e experiências possíveis.",
  },
  {
    id: "04",
    title: "Validação e aprendizado contínuo",
    description:
      "Os resultados são comparados com dados reais, refinando continuamente o modelo e aproximando a IA do raciocínio humano.",
  },
];

export function HowItWorksSectionMobile() {
  return (
    <div className="flex flex-col gap-10 px-4 mt-12 text-center">
      <p className="typo-h4 text-[var(--dark-charcoal)]">
        Somos um projeto que{" "}
        <span
          style={{
            background:
              "linear-gradient(90deg, #9124FF 4.27%, #FF6682 63.34%, #F2E461 113.12%)",
            backgroundClip: "text",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            color: "transparent",
            display: "inline",
            wordBreak: "keep-all",
          }}
        >
          mergulha fundo no raciocínio humano e traduz esse pensamento em
          inteligência
        </span>{" "}
        aplicada ao design.
      </p>

      <div className="flex flex-col gap-6 items-center">
        {HOW_IT_WORKS_STEPS.map((step) => (
          <article
            key={step.id}
            className="flex flex-col gap-5 w-full max-w-[360px] rounded-3xl border border-[var(--platinum)] bg-white p-6 shadow-[0_18px_40px_rgba(15,23,42,0.08)] text-left"
          >
            <div className="flex flex-col gap-3">
              <span className="typo-h3 text-[var(--tiffany-blue)]">
                {step.id}
              </span>
              <h4 className="typo-h6 text-[var(--dark-charcoal)]">
                {step.title}
              </h4>
            </div>
            <p className="typo-body-2 text-[var(--outer-space)]">
              {step.description}
            </p>
          </article>
        ))}
      </div>
    </div>
  );
}
