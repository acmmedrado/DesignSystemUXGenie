import BrandHome from "@/design-system/brand/BrandHome";
import { StartCreatingCta } from "@/design-system/components/buttons/StartCreatingCta";

function HeroIntroHeading() {
  return (
    <div className="flex flex-wrap items-start gap-6 lg:gap-8">
      <p className="origin-top-left -rotate-[4deg] text-center font-['Caveat',cursive] text-[82.1px] font-bold leading-[62.83px] text-[#EAEAEA]">
        Sua nova IA
      </p>

      <div className="flex w-full min-h-[100px] max-w-[900px] flex-col items-start justify-between gap-8 rounded-[1px] lg:flex-row -mt-[45px]">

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
    <p className="max-w-[496.21px] text-[18px] leading-[23.4px] tracking-[0.03em] text-[#323333]">
      Explorando como a inteligência artificial{' '}
      <span className="font-medium">pode compreender, representar e simular o comportamento humano</span>{' '}
      no design de experiências.
    </p>
  );
}

export function HeroIntro() {
  return (
    <div className="flex max-w-2xl flex-col gap-[42px]">
      <HeroIntroHeading />
      <StartCreatingCta />
      <HeroIntroDescription />
    </div>
  );
}
