import BrandHome from "@/design-system/brand/BrandHome";
import { StartCreatingCta } from "@/design-system/components/buttons/StartCreatingCta";

function HeroIntroHeading() {
  return (
    <div className="flex flex-col items-center gap-6 text-center lg:flex-row lg:flex-wrap lg:items-start lg:gap-8 lg:text-left">
      <p className="origin-top-left -rotate-[4deg] text-center font-['Caveat',cursive] text-[82.1px] font-bold leading-[62.83px] text-[#EAEAEA]">
        Sua nova IA
      </p>

      <div className="flex w-full min-h-[100px] max-w-[900px] flex-col items-center justify-between gap-8 rounded-[1px] lg:-mt-[45px] lg:flex-row lg:items-start">

        <BrandHome />

        <p className="max-w-[320px] text-center text-[16px] leading-[22px] tracking-[0.02em] text-[#323333] lg:text-left">
          Entre a lógica da máquina e a <span className="italic font-semibold">sensibilidade</span> humana
        </p>
      </div>
    </div>
  );
}

function HeroIntroDescription() {
  return (
    <p className="max-w-[496.21px] text-center text-[18px] leading-[23.4px] tracking-[0.03em] text-[#323333] lg:text-left">
      Explorando como a inteligência artificial{' '}
      <span className="font-medium">pode compreender, representar e simular o comportamento humano</span>{' '}
      no design de experiências.
    </p>
  );
}

export function HeroIntro() {
  return (
    <div className="flex max-w-2xl flex-col items-center gap-[42px] text-center lg:items-start lg:text-left">
      <HeroIntroHeading />
      <div className="flex w-full justify-center lg:justify-start">
        <StartCreatingCta />
      </div>
      <HeroIntroDescription />
    </div>
  );
}
