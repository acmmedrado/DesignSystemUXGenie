import { ArrowRight } from "lucide-react";

import { Button } from "@/design-system/atoms/button";

const BENEFITS = [
  {
    title: "Pesquisa aplicada",
    description:
      "Acompanhe descobertas e participe das rodadas que investigam como a IA interpreta dados de UX.",
  },
  {
    title: "Rede colaborativa",
    description:
      "Conecte-se com profissionais de produto, pesquisa e tecnologia que também cocriam com o GenieUX.",
  },
  {
    title: "Insights personalizados",
    description:
      "Receba recomendações de personas, jornadas e oportunidades construídas com base nos dados do seu time.",
  },
];

export function RegistrationBenefitsSection() {
  return (
    <div className="flex flex-col gap-12 px-4 sm:px-6 lg:px-12">
      <header className="flex flex-col gap-4">
        <span className="text-xs font-semibold uppercase tracking-[0.24em] text-[#23596A]">
          Por que participar?
        </span>
        <h2 className="max-w-3xl text-3xl font-bold uppercase leading-[1.15] tracking-[0.06em] text-[#323333] sm:text-[36px]">
          Uma comunidade que cocria experiências com inteligência artificial
        </h2>
        <p className="max-w-2xl text-base leading-relaxed tracking-[0.02em] text-[#323333]">
          Cadastre-se para desbloquear recursos em evolução constante, acompanhar os bastidores da pesquisa e orientar os
          próximos capítulos do GenieUX.
        </p>
      </header>

      <div className="grid gap-6 lg:grid-cols-3">
        {BENEFITS.map((benefit) => (
          <article
            key={benefit.title}
            className="flex h-full flex-col gap-4 rounded-[24px] border border-[#D8DCE1] bg-white p-6 shadow-[0_12px_24px_rgba(15,23,42,0.08)]"
          >
            <h3 className="text-xl font-semibold tracking-[0.04em] text-[#323333]">{benefit.title}</h3>
            <p className="flex-1 text-sm leading-relaxed tracking-[0.02em] text-[#4C4D4E]">{benefit.description}</p>
          </article>
        ))}
      </div>

      <div className="flex flex-col gap-3 rounded-[24px] border border-dashed border-[#D8DCE1] bg-white/70 p-6 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-2xl text-sm leading-relaxed tracking-[0.02em] text-[#323333]">
          Ainda tem dúvidas? Entre em contato com a equipe GenieUX e descubra como a IA pode potencializar os seus processos de
          design.
        </p>

        <Button
          variant="degrade"
          className="inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold uppercase tracking-[0.08em]"
        >
          Falar com a equipe
          <ArrowRight className="size-4" strokeWidth={2.5} />
        </Button>
      </div>
    </div>
  );
}
