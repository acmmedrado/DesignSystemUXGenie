import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

export function HeroSection() {
  return (
    <div className="flex flex-col gap-10 px-4 sm:px-6 lg:flex-row lg:items-start lg:justify-between lg:px-12">
      <div className="flex max-w-2xl flex-col gap-[42px]">
        <div className="flex flex-wrap items-start gap-6 lg:gap-8">
          <p className="origin-top-left -rotate-[4deg] text-center font-['Caveat',cursive] text-[82.1px] font-bold leading-[62.83px] text-[#EAEAEA]">
            Sua nova IA
          </p>
          <div className="hidden h-[113.27px] w-full max-w-[508.83px] rounded-[1px] bg-[#00B6C3] lg:block" />
          <p className="max-w-[268.59px] text-[14px] leading-[18.2px] tracking-[0.02em] text-[#323333]">
            Entre a lógica da máquina e a <span className="italic font-semibold">sensibilidade</span> humana
          </p>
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
          Explorando como a inteligência artificial <span className="font-medium">pode compreender, representar e simular o comportamento humano</span> no design de experiências.
        </p>
      </div>

      <div className="flex w-full max-w-xl flex-col gap-6 sm:flex-row sm:items-end sm:justify-start sm:gap-6 lg:max-w-none">
        <div className="grid w-full grid-cols-2 gap-3 sm:w-[214px]">
          <div className="h-[100px] rounded-[12px] bg-transparent" />
          <div className="h-[100px] rounded-[12px] border border-[#D8DCE1] bg-[#F9F9F9] p-[5.12px]" />
          <div className="h-[100px] rounded-[12px] border border-[#D8DCE1] bg-[#F9F9F9] p-[5.12px]" />
          <div className="h-[100px] rounded-[12px] bg-transparent" />
        </div>

        <div className="flex flex-1 flex-col items-end gap-6 sm:flex-none sm:items-start">
          <p className="max-w-[231.54px] text-right text-[14px] leading-[18.2px] tracking-[0.02em] text-[#323333] sm:text-left">
            Uma jornada entre teoria, simulação e prática <span className="font-semibold">para compreender como a IA pode ampliar o olhar do pesquisador de UX.</span>
          </p>

          <div className="flex flex-col items-center gap-6 rounded-[12px] border border-[#D8DCE1] bg-[#F9F9F9] p-3">
            <div className="relative h-[152.88px] w-[209px]">
              <div className="absolute left-[7.88px] top-[8.28px] h-[135.98px] w-[194.78px] rounded-[4.68px] border border-[#D9D9D9] bg-white" />
              <div className="absolute left-[14.75px] top-[17.6px] h-[8.35px] w-[8.35px] rounded-full border border-[#D9D9D9]" />
              <div className="absolute left-[25.45px] top-[17.6px] h-[8.35px] w-[8.35px] rounded-full border border-[#D9D9D9]" />
              <div className="absolute left-[36.15px] top-[17.6px] h-[8.35px] w-[8.35px] rounded-full border border-[#D9D9D9]" />
              <div className="absolute left-[7.88px] top-[32.74px] h-[20.44px] w-[194.78px] rounded-b-[4.68px] border border-t-0 border-[#D9D9D9]" />
              <div className="absolute left-[15.9px] top-[41.91px] h-[2.82px] w-[59.92px] rounded-[0.78px] bg-[#D9D9D9]" />
              <div className="absolute left-[79.9px] top-[38.74px] h-[9.69px] w-[33.64px] rounded-[1.56px] bg-[#D9D9D9]" />
              <div className="absolute left-[41.23px] top-[76.91px] h-[16.88px] w-[32.58px] bg-[#D9D9D9]" />
              <div className="absolute left-[8.66px] top-[110.38px] h-[16.88px] w-[32.58px] bg-[#D9D9D9]" />
              <div className="absolute left-[73.58px] top-[127.26px] h-[16.88px] w-[32.58px] bg-[#D9D9D9]" />
              <div className="absolute left-[170.85px] top-[110.38px] h-[16.88px] w-[30.76px] bg-[#D9D9D9]" />
              <div className="absolute left-[106.68px] top-[93.5px] h-[16.88px] w-[31.82px] bg-[#D9D9D9]" />

              <div className="absolute left-[0.06px] top-[38.74px] h-[49.78px] w-[49.78px] rounded-full border border-white bg-gradient-to-br from-[#FFBD3C] via-[#FFCCD5] to-[#FFCCD5] shadow-[0px_3.9105px_7.8211px_rgba(0,0,0,0.25)]" />
              <div className="absolute left-[70.34px] top-[46.64px] h-[69.87px] w-[69.87px] rounded-full border border-white bg-gradient-to-r from-[#9124FF] via-[#FF6682] to-[#F2E461] shadow-[0px_7.7942px_15.5885px_rgba(0,0,0,0.25)]" />
              <div className="absolute left-[170.85px] top-[48.43px] h-[38.15px] w-[38.15px] rounded-full border border-white bg-gradient-to-br from-[#FFBD3C] via-[#FFE6A1] to-[#FFE6A1] shadow-[7.7942px_7.7942px_23.3827px_rgba(0,0,0,0.25)]" />
              <div className="absolute left-[138.5px] top-[110.38px] h-[31.12px] w-[31.12px] rounded-full border border-white bg-gradient-to-br from-[#00B6C3] via-[#CCFCFF] to-[#CCFCFF] shadow-[0px_7.7942px_15.5885px_rgba(0,0,0,0.25)]" />
              <div className="absolute left-[14.78px] top-[112.83px] h-[35.05px] w-[35.05px] rounded-full border border-white bg-gradient-to-br from-[#D60B30] via-[#F2EDC2] to-[#F2EDC2] shadow-[0px_3.9105px_7.8211px_rgba(0,0,0,0.25)]" />
              <div className="absolute left-[51.23px] top-0 h-[28.67px] w-[28.67px] rounded-full border border-white bg-gradient-to-br from-[#4CAE00] via-[#F2EDC2] to-[#F2EDC2] shadow-[0px_3.1985px_6.397px_rgba(0,0,0,0.25)]" />
              <div className="absolute left-[127.72px] top-[9.46px] h-[35.27px] w-[35.27px] rounded-full border border-white bg-gradient-to-br from-[#5D00BB] via-[#F2EDC2] to-[#F2EDC2] shadow-[0px_3.9343px_7.8687px_rgba(0,0,0,0.25)]" />
            </div>

            <div className="flex flex-col items-center gap-1 text-center">
              <p className="text-[44.13px] font-bold leading-[48.54px] tracking-[0.07em] text-[#23596A]">127+</p>
              <p className="max-w-[200.48px] text-[12px] leading-[15.6px] tracking-[0.15em] text-black">
                Interações analisadas entre usuários e IA
              </p>
            </div>
            <p className="max-w-[209px] text-center text-[12px] leading-[15.6px] tracking-[0.15em] text-black">
              Cada resposta foi observada, interpretada e classificada em múltiplos contextos de uso.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
