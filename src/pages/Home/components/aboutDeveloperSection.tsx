import aboutUSImage from "@/assets/aboutUS.png";
import { Button } from "@/design-system/atoms/button";

export function AboutDeveloperSection() {
  return (
    <div className="mt-16 grid gap-16 px-4 sm:px-6 lg:grid-cols-[minmax(0,380px)_minmax(0,1fr)] lg:gap-20 lg:px-12 lg:mt-20">
      <div className="flex flex-col items-center gap-12 text-center lg:items-start lg:text-left">
        <div className="relative inline-block" style={{ height: "120px" }}>
          <p
            className="absolute left-1/2 top-0 -translate-x-1/2 -rotate-[4deg] text-center font-['Caveat',cursive] text-[64px] font-bold leading-[52px] text-[#EAEAEA] select-none sm:text-[82px] sm:leading-[62px] lg:left-0 lg:translate-x-0"
            style={{
              transformOrigin: "top left",
              zIndex: 1,
            }}
          >
            About US
          </p>
          <p
            style={{
              position: "absolute",
              bottom: "0",
              zIndex: 2,
              fontWeight: 700,
              lineHeight: "1",
              textTransform: "uppercase",
            }}
            className="absolute left-1/2 -translate-x-1/2 translate-y-[10px] text-[2.4rem] sm:left-0 sm:translate-x-0 sm:text-[2.8rem]"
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
            Mestranda em Engenharia da Computação pela COPPE/UFRJ, pesquisadora em Design de Experiência e Inteligência
            Artificial.
          </p>
          <p className="typo-body-1 text-[var(--outer-space)]">
            Autora do projeto GenieUX, propõe um modelo de personas cognitivas e simulações de UX orientadas por IA, explorando
            como sistemas inteligentes podem compreender e representar o comportamento humano dentro de processos de design.
          </p>
          {/* Botão CTA */}
        <div className="flex justify-center lg:justify-start">
          <Button
            type="button"
            onClick={() => window.open("https://www.anamedrado.com.br", "_blank")}
            aria-label="Contratar serviço especializado"
            className="btn btn--round btn--md btn--degrade"
          >
            Contratar serviço especializado
          </Button>
        </div>
        </div>
      </div>

      {/* Imagem ampliada no web */}
      <div className="flex items-center justify-center">
        <img
          src={aboutUSImage}
          alt="Sobre a desenvolvedora"
          className="w-full max-w-[480px] sm:max-w-[520px] lg:max-w-[720px] xl:max-w-[1060px] 2xl:max-w-[960px] transition-all duration-300"
        />
      </div>
    </div>
  );
}
