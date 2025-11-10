import PeopleGroup from "@/assets/people-group.svg";

function PersonaBackdropGrid() {
  return (
    <div className="hidden w-full grid-cols-2 gap-3 sm:grid sm:w-[214px]">
      <div className="h-[100px] rounded-[12px] bg-transparent" />
      <div className="h-[100px] rounded-[12px] border border-[#D8DCE1] bg-[#F9F9F9] p-[5.12px]" />
      <div className="h-[100px] rounded-[12px] border border-[#D8DCE1] bg-[#F9F9F9] p-[5.12px]" />
      <div className="h-[100px] rounded-[12px] bg-transparent" />
    </div>
  );
}

function HeroPersonaIllustration() {
  return (
    <div className="relative flex h-[152.88px] w-[209px] items-center justify-center overflow-hidden">
      <img
        src={PeopleGroup}
        alt="Grupo de pessoas interagindo com tecnologia"
        className="h-full w-full translate-x-[14px] object-contain object-center"
      />
    </div>
  );
}

function HeroPersonaStats() {
  return (
    <div className="flex flex-col items-center gap-1 text-center">
      <p className="text-[44.13px] font-bold leading-[48.54px] tracking-[0.07em] text-[#23596A]">127+</p>
      <p className="max-w-[200.48px] text-[12px] leading-[15.6px] tracking-[0.15em] text-black">
        Interações analisadas entre usuários e IA
      </p>
    </div>
  );
}

function HeroPersonaSummary() {
  return (
    <p className="max-w-[209px] text-center text-[12px] leading-[15.6px] tracking-[0.15em] text-black">
      Cada resposta foi observada, interpretada e classificada em múltiplos contextos de uso.
    </p>
  );
}

export function HeroStatsCard() {
  return (
    <div className="flex w-full max-w-xl flex-col items-center gap-6 sm:flex-row sm:items-center sm:justify-center sm:gap-6 lg:max-w-none lg:-ml-[65px] lg:items-start">
      <PersonaBackdropGrid />
      <div className="flex flex-1 flex-col items-center gap-6 text-center sm:flex-none sm:items-start sm:text-left">
        <p className="max-w-[231.54px] text-[14px] leading-[18.2px] tracking-[0.02em] text-[#323333] sm:text-right">
          Uma jornada entre teoria, simulação e prática{' '}
          <span className="font-semibold">para compreender como a IA pode ampliar o olhar do pesquisador de UX.</span>
        </p>

        <div className="flex flex-col items-center gap-6 self-center rounded-[12px] border border-[#D8DCE1] bg-[#F9F9F9] p-3">
          <HeroPersonaIllustration />
          <HeroPersonaStats />
          <HeroPersonaSummary />
        </div>
      </div>
    </div>
  );
}
