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
    <div className="grid gap-12 lg:grid-cols-[minmax(0,360px)_minmax(0,1fr)] xl:gap-16">
      <div className="flex flex-col gap-10">
        <h2 className="origin-top-left -rotate-[4deg] text-center font-['Caveat',cursive] text-[82.1px] font-bold leading-[62.83px] text-[#EAEAEA] lg:text-left">
          Sobre a desenvolvedora
        </h2>
        <div className="flex flex-col gap-4">
          <p className="typo-body-1 text-[var(--outer-space)]">
            Mestranda em Engenharia da Computação pela COPPE/UFRJ, pesquisadora em Design de Experiência e Inteligência Artificial.
          </p>
          <p className="typo-body-1 text-[var(--outer-space)]">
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
