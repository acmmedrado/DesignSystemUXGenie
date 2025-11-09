import { Badge } from "@/design-system/atoms/badge";
import type { PersonaResponse } from "@/design-system/components/CreatePersonaMultiStepDialog";

type JourneyHeaderProps = {
  persona?: PersonaResponse | null;
  context?: string | null;
  projectName?: string | null;
  projectDescription?: string | null;
};

export function JourneyHeader({
  persona,
  context,
  projectName,
  projectDescription,
}: JourneyHeaderProps) {
  const personaRank = persona?.rank ?? "Persona";
  const personaName = persona?.name ?? "Nome da Persona";
  const personaType = persona?.type ?? "Tipo da persona";
  const personaInfo =
    persona?.info ?? "Informações da persona não disponíveis no momento.";
  const personaQuote =
    persona?.quote ?? "Nenhuma citação disponível para esta persona.";

  const resolvedProjectName = projectName ?? null;
  const scenarioDescription =
    context ??
    projectDescription ??
    (resolvedProjectName
      ? "Utilize este projeto para gerar artefatos personalizados na jornada."
      : "O projeto da jornada não foi informado para esta persona.");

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
              {personaRank}
            </Badge>

            {/* Nome e tipo */}
            <div className="flex flex-col">
              <span className="typo-h4 text-[var(--dark-charcoal)]">
                {personaName}
              </span>
              <span className="typo-body-1 text-[var(--dark-charcoal)]">
                {personaType}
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
              {personaInfo}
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
              {personaQuote}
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
          {resolvedProjectName ? (
            <span className="typo-body-1 font-semibold leading-snug">
              {resolvedProjectName}
            </span>
          ) : null}
          <p
            className="
              typo-body-2 opacity-90 leading-snug
              max-w-full break-words
            "
          >
            {scenarioDescription}
          </p>
        </div>
      </div>
    </header>
  );
}
