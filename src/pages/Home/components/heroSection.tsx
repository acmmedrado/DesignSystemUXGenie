import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

import PeopleGroup from "@/assets/people-group.svg";
import BrandHome from "@/design-system/brand/BrandHome";

export function HeroSection() {
  return (
    <div className="flex flex-col gap-10 px-4 sm:px-6 lg:flex-row lg:items-start lg:justify-between lg:px-12">
      <div className="flex max-w-2xl flex-col gap-[42px]">
        <div className="flex flex-wrap items-start gap-6 lg:gap-8">
          <p className="origin-top-left -rotate-[4deg] text-center font-['Caveat',cursive] text-[82.1px] font-bold leading-[62.83px] text-[#EAEAEA]">
            Sua nova IA
          </p>
          <div className="flex flex-col lg:flex-row items-start justify-between gap-8 w-full max-w-[900px] min-h-[100px] rounded-[1px]">
            <BrandHome />

            <p className="max-w-[320px] text-[16px] leading-[22px] tracking-[0.02em] text-[#323333] text-center lg:text-left">
              Entre a lógica da máquina e a{" "}
              <span className="italic font-semibold">sensibilidade</span> humana
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-[6px] rounded-full border border-[#D8DCE1] bg-[#F9F9F9] p-[2px]">
            <Link
              to="/cadastro"
              className="rounded-[21px] px-6 py-2.5 text-center text-[16px] font-normal leading-4 tracking-[0.2px] text-[#323333] transition-colors hover:text-[#1F2733]"
            >
              Comece a criar
            </Link>
            <Link
              to="/projetos"
              className="flex items-center justify-center rounded-[21px] bg-gradient-to-r from-[#9124FF] via-[#FF6682] to-[#F2E461] px-6 py-1 text-white transition-shadow hover:shadow-[0px_8px_20px_rgba(145,36,255,0.35)]"
              aria-label="Ir para projetos"
            >
              <ArrowRight className="h-5 w-5" />
            </Link>
          </div>
        </div>

        <p className="max-w-[496.21px] text-[18px] leading-[23.4px] tracking-[0.03em] text-[#323333]">
          Explorando como a inteligência artificial{" "}
          <span className="font-medium">
            pode compreender, representar e simular o comportamento humano
          </span>{" "}
          no design de experiências.
        </p>
      </div>

      <div className="flex w-full max-w-xl flex-col items-center gap-6 sm:flex-row sm:items-center sm:justify-center sm:gap-6 lg:max-w-none">
        <div className="grid w-full grid-cols-2 gap-3 sm:w-[214px]">
          <div className="h-[100px] rounded-[12px] bg-transparent" />
          <div className="h-[100px] rounded-[12px] border border-[#D8DCE1] bg-[#F9F9F9] p-[5.12px]" />
          <div className="h-[100px] rounded-[12px] border border-[#D8DCE1] bg-[#F9F9F9] p-[5.12px]" />
          <div className="h-[100px] rounded-[12px] bg-transparent" />
        </div>

        <div className="flex flex-1 flex-col items-center gap-6 sm:flex-none sm:items-start">
          <p className="max-w-[231.54px] text-right text-[14px] leading-[18.2px] tracking-[0.02em] text-[#323333]">
            Uma jornada entre teoria, simulação e prática{" "}
            <span className="font-semibold">
              para compreender como a IA pode ampliar o olhar do pesquisador de
              UX.
            </span>
          </p>

          <div className="flex flex-col items-center gap-6 rounded-[12px] border border-[#D8DCE1] bg-[#F9F9F9] p-3">
            <div className="relative flex h-[152.88px] w-[209px] items-center justify-center">
              <img
                src={PeopleGroup}
                alt="Grupo de pessoas interagindo com tecnologia"
                className="h-full w-full object-cover"
              />
            </div>

            <div className="flex flex-col items-center gap-1 text-center">
              <p className="text-[44.13px] font-bold leading-[48.54px] tracking-[0.07em] text-[#23596A]">
                127+
              </p>
              <p className="max-w-[200.48px] text-[12px] leading-[15.6px] tracking-[0.15em] text-black">
                Interações analisadas entre usuários e IA
              </p>
            </div>

            <p className="max-w-[209px] text-center text-[12px] leading-[15.6px] tracking-[0.15em] text-black">
              Cada resposta foi observada, interpretada e classificada em
              múltiplos contextos de uso.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
