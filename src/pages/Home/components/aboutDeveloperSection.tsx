import { cn } from "@/lib/utils";

const IMAGE_PLACEHOLDERS = [
  "bg-[#FCEED3]",
  "bg-[#E5DEFF]",
  "bg-[#C6F3FF]",
  "bg-[#FFD8EB]",
  "bg-[#FFE8C8]",
];

export function AboutDeveloperSection() {
  return (
    <div className="grid gap-10 lg:grid-cols-[minmax(0,360px)_minmax(0,1fr)] xl:gap-16">
      <div className="flex flex-col gap-6">
        <div className="flex flex-col gap-4">
          <span className="typo-overline uppercase tracking-[0.16em] text-[var(--purple)]">
            Conheça quem está por trás do GenieUX
          </span>
          <p className="typo-caption inline-flex w-fit items-center gap-2 rounded-full border border-[var(--platinum)] bg-[var(--alabaster)] px-4 py-2 text-[var(--outer-space)]">
            Transforme memórias em experiências memoráveis.
          </p>
          <h3 className="typo-h3 text-[var(--dark-charcoal)]">
            SOBRE A{" "}
            <span className="bg-gradient-to-r from-[#9124FF] via-[#FF6682] to-[#F2E461] bg-clip-text text-transparent">
              DESENVOLVEDORA
            </span>
          </h3>
        </div>
        <div className="flex flex-col gap-4">
          <p className="typo-body-1 text-[var(--outer-space)]">
            Mestranda em Engenharia da Computação pela COPPE/UFRJ, pesquisadora em Design de Experiência e Inteligência Artificial.
          </p>
          <p className="typo-body-2 text-[var(--outer-space)]">
            Autora do projeto GenieUX, propõe um modelo de personas cognitivas e simulações de UX orientadas por IA, explorando como sistemas inteligentes podem compreender e representar o comportamento humano dentro de processos de design.
          </p>
        </div>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 sm:gap-5 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
        {IMAGE_PLACEHOLDERS.map((colorClass, index) => (
          <div
            key={index}
            className={cn(
              "aspect-[4/5] rounded-3xl border border-[var(--platinum)] bg-gradient-to-br from-white/40 to-white/0 shadow-[0_20px_45px_rgba(15,23,42,0.08)]",
              colorClass,
              index === 0 ? "sm:col-span-2 sm:row-span-2" : "",
              index === 4 ? "sm:col-span-2" : "",
            )}
          />
        ))}
      </div>
    </div>
  );
}
