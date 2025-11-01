import PeopleGroup from "@/assets/people-group.svg";

function PersonaBackdropGrid() {
  return (
    <div className="grid w-full grid-cols-2 gap-3 sm:w-[214px]">
      <div className="h-[100px] rounded-[12px] bg-transparent" />
      <div className="h-[100px] rounded-[12px] border border-[#D8DCE1] bg-[#F9F9F9] p-[5.12px]" />
      <div className="h-[100px] rounded-[12px] border border-[#D8DCE1] bg-[#F9F9F9] p-[5.12px]" />
      <div className="h-[100px] rounded-[12px] bg-transparent" />
    </div>
  );
}

function HeroPersonaIllustration() {
  return (
    <div className="grid h-[152.88px] w-[209px] place-items-center">
      <div className="flex h-full w-full items-center justify-center">
        <img
          src={PeopleGroup}
          alt="Grupo de pessoas interagindo com tecnologia"
          className="max-h-full max-w-full object-contain object-center"
        />
      </div>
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
    <div className="flex w-full max-w-xl flex-col items-center gap-6 sm:flex-row sm:items-center sm:justify-center sm:gap-6 lg:max-w-none">
      <PersonaBackdropGrid />

      <div className="flex flex-1 flex-col items-center gap-6 sm:flex-none sm:items-start">
        <p className="max-w-[231.54px] text-right text-[14px] leading-[18.2px] tracking-[0.02em] text-[#323333]">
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
