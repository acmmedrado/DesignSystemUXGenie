import { Badge } from "@/design-system/atoms/badge";

export function JourneyHeader() {
  return (
    <header
      className="
        flex flex-col xl:flex-row
        items-start xl:items-stretch
        justify-between
        gap-10 xl:gap-[42px]
        w-full
        min-w-0
      "
    >
      {/* === BLOCO ESQUERDO – PERSONA === */}
      <div className="flex flex-col gap-[22px] min-w-0 flex-1">
        <div
          className="
            flex flex-col
            items-center xl:items-start
            gap-6 xl:gap-[42px]
            w-full
            max-w-full
          "
        >
          <div
            className="
              flex flex-col gap-3
              text-center xl:text-left
              w-full
              min-w-0
              max-w-[640px]
            "
          >
            {/* Badge */}
            <Badge className="bg-[var(--tiffany-blue)] w-fit mx-auto xl:mx-0">
              Persona Primária
            </Badge>

            {/* Nome e tipo */}
            <div className="flex flex-col">
              <span className="typo-h4 text-[var(--dark-charcoal)]">
                Nome da Persona
              </span>
              <span className="typo-body-1 text-[var(--dark-charcoal)]">
                Usuário impulsivo de E-commerce
              </span>
            </div>

            {/* Linha de gradiente */}
            <div
              className="
                h-[2px]
                w-[180px] sm:w-[220px] lg:w-[253px]
                mx-auto xl:mx-0
                bg-[linear-gradient(90deg,_#9124FF_4.27%,_#FF6682_63.34%,_#F2E461_113.12%)]
              "
            />

            {/* Descrição */}
            <span
              className="
                typo-body-2 text-[var(--dark-charcoal)]
                max-w-full xl:max-w-[480px]
                leading-snug
                break-words
              "
            >
              26 anos | Feminina | Dispositivo preferido: Smartphone <br />
              Analista de Mídias Digitais | Startup de tecnologia em São Paulo (SP)
            </span>

            {/* Citação */}
            <Badge
              className="
                bg-white
                typo-label text-[var(--dark-charcoal)]
                !lowercase w-fit
                mx-auto xl:mx-0
                text-center xl:text-left
              "
            >
              “Se tiver que preencher mais de dois campos, eu desisto.”
            </Badge>
          </div>
        </div>
      </div>

      {/* === BLOCO DIREITO – CENÁRIO === */}
      <div
        className="
          flex flex-col
          xl:max-w-[480px]
          w-full
          min-w-0
          text-center xl:text-left
        "
      >
        {/* Caixa branca do cenário */}
        <div
          className="
            bg-white
            rounded-[8px]
            px-5 py-4
            flex flex-col gap-3
            text-[var(--dark-charcoal)]
          "
        >
          <h6 className="typo-h6 mb-1">Cenário</h6>
          <p
            className="
              typo-body-2 opacity-90 leading-snug
              max-w-full break-words
            "
          >
            Usuária jovem, impulsiva e digitalmente exigente acessa um anúncio
            de produto no Instagram durante uma pausa no trabalho. Motivada
            pela curiosidade e desejo imediato, inicia uma jornada de compra em
            um app de e-commerce pelo celular. Sua decisão depende diretamente
            da fluidez da experiência, clareza das informações e confiança visual
            transmitida nos primeiros segundos.
          </p>
        </div>
      </div>
    </header>
  );
}
