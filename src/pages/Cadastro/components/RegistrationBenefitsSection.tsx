import { ArrowRight } from "lucide-react";

import { Button } from "@/design-system/atoms/button";

const BENEFITS = [
  {
    title: "Pesquisa aplicada",
    description:
      "Receba convites exclusivos para acompanhar resultados e participar de novas rodadas de testes do GenieUX.",
  },
  {
    title: "Rede colaborativa",
    description:
      "Conecte-se com profissionais de UX, produto e pesquisa que também exploram a interseção entre IA e experiência humana.",
  },
  {
    title: "Insights personalizados",
    description:
      "Receba recomendações de personas, jornadas e oportunidades de melhoria a partir dos dados reais do seu time.",
  },
];

export function RegistrationBenefitsSection() {
  return (
    <div className="relative overflow-hidden rounded-[32px] border border-[var(--platinum)] bg-white px-6 py-12 shadow-[0_18px_40px_rgba(15,23,42,0.05)] sm:px-12">
      <div
        aria-hidden
        className="pointer-events-none absolute -left-16 top-12 h-32 w-32 rounded-full bg-[#9124FF]/15 blur-2xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -right-24 bottom-0 h-40 w-40 rounded-full bg-[#FF6682]/15 blur-3xl"
      />

      <div className="relative z-10 flex flex-col gap-10">
        <header className="flex flex-col gap-4">
          <span className="text-sm font-semibold uppercase tracking-[0.2em] text-[#9124FF]">
            Por que participar?
          </span>
          <h2 className="max-w-3xl text-3xl font-bold uppercase leading-[1.15] tracking-[0.06em] text-[#323333] sm:text-[36px]">
            Uma comunidade que cocria experiências com inteligência artificial
          </h2>
          <p className="max-w-2xl text-base leading-relaxed tracking-[0.02em] text-[#323333]">
            Ao se cadastrar você desbloqueia recursos em evolução constante, acompanha descobertas da pesquisa e ajuda a orientar os próximos capítulos do GenieUX.
          </p>
        </header>

        <div className="grid gap-6 lg:grid-cols-3">
          {BENEFITS.map((benefit) => (
            <article
              key={benefit.title}
              className="flex h-full flex-col gap-4 rounded-[24px] border border-[var(--platinum)] bg-[#FDFDFF] p-6 shadow-[0_12px_24px_rgba(15,23,42,0.08)]"
            >
              <h3 className="text-xl font-semibold tracking-[0.04em] text-[#323333]">{benefit.title}</h3>
              <p className="flex-1 text-sm leading-relaxed tracking-[0.02em] text-[#4C4D4E]">{benefit.description}</p>
            </article>
          ))}
        </div>

        <div className="flex flex-col gap-3 rounded-[24px] border border-dashed border-[#9124FF]/40 bg-[#F9F5FF] p-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="max-w-2xl text-sm leading-relaxed tracking-[0.02em] text-[#323333]">
            Ainda tem dúvidas? Entre em contato com a equipe GenieUX e descubra como a IA pode potencializar os seus processos de design.
          </div>

          <Button
            variant="degrade"
            className="inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold uppercase tracking-[0.08em]"
          >
            Falar com a equipe
            <ArrowRight className="size-4" strokeWidth={2.5} />
          </Button>
        </div>
      </div>
    </div>
  );
}
