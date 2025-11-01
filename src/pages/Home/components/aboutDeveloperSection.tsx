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
        <div className="relative inline-block" style={{ height: "120px" }}>
  <p
    className="absolute left-0 top-0 -rotate-[4deg] text-center font-['Caveat',cursive] text-[82px] font-bold leading-[62px] text-[#EAEAEA] select-none"
    style={{
      transformOrigin: "top left",
      transform: "translateY(0px)", // controla a posição vertical
      zIndex: 1,
    }}
  >
    About US
  </p>

  <p
    style={{
      position: "absolute",
      bottom: "0",
      left: "0",
      zIndex: 2,
      fontWeight: 700,
      fontSize: "2.8rem",
      lineHeight: "1",
      textTransform: "uppercase",
      transform: "translateY(10px)", // menor valor = menos sobreposição
    }}
  >
    <span style={{ color: "#00B6C3" }}>Sobre a </span>
    <span
      style={{
        background:
          "linear-gradient(90deg, #9124FF 4.27%, #FF6682 63.34%, #F2E461 113.12%)",
        backgroundClip: "text",
        WebkitBackgroundClip: "text",
        WebkitTextFillColor: "transparent",
      }}
    >
      Desenvolvedora
    </span>
  </p>
</div>

        <div className="flex flex-col gap-4">
          <p className="typo-body-1 text-[var(--outer-space)]">
            Mestranda em Engenharia da Computação pela COPPE/UFRJ, pesquisadora
            em Design de Experiência e Inteligência Artificial.
          </p>
          <p className="typo-body-1 text-[var(--outer-space)]">
            Autora do projeto GenieUX, propõe um modelo de personas cognitivas e
            simulações de UX orientadas por IA, explorando como sistemas
            inteligentes podem compreender e representar o comportamento humano
            dentro de processos de design.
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
              index === 4 ? "sm:col-span-2" : ""
            )}
          />
        ))}
      </div>
    </div>
  );
}
