import { useCallback, useEffect, useState, type MouseEvent } from "react";

import { Layout } from "../Persona/Layout";
import ComportamentalTendencyChart from "@/design-system/components/comportamentalTendencyChart";
import type { PersonaResponse } from "@/design-system/components/CreatePersonaMultiStepDialog";
import { LoadingOverlay } from "@/design-system/components/loadingOverlay";
import { PersonaAtribbutesCard } from "@/design-system/components/personaAtribbutesCard";
import { PersonaInfoCard } from "@/design-system/components/personaInfoCard";
import { Badge } from "@/design-system/atoms/badge";
import locationMapBackground from "@/assets/location-map-dots.svg";
import { fetchPersonaById } from "@/services/persona";
import { useQuery } from "@tanstack/react-query";
import { CloseSquare } from "iconsax-reactjs";
import { useParams } from "react-router";

import {
  PersonaFieldEditDialog,
  type PersonaFieldEditPayload,
  type PersonaFieldSelection,
} from "./components/PersonaFieldEditDialog";

type PersonaFieldPath = (string | number)[];

type PersonaFieldConfig = {
  path: PersonaFieldPath;
  label: string;
  placeholder?: string;
  formatValue?: (persona: PersonaResponse) => string;
  parse?: (input: string) => string | number | null;
};

const focusRingClass =
  "outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[var(--tiffany-blue)] focus-visible:ring-offset-white";

const parseNumber = (input: string) => {
  const normalized = input.replace(",", ".");
  const parsed = Number(normalized);
  return Number.isFinite(parsed) ? parsed : null;
};

const clampPercentage = (value: number) => {
  if (!Number.isFinite(value)) {
    return 0;
  }

  return Math.min(100, Math.max(0, value));
};

const fivePointScaleToPercent = (value: unknown) => {
  const numeric = Number(value);

  if (!Number.isFinite(numeric)) {
    return 0;
  }

  return clampPercentage((numeric / 5) * 100);
};

function getValueFromPath(persona: PersonaResponse, path: PersonaFieldPath) {
  let current: unknown = persona;

  for (const segment of path) {
    if (current == null || typeof current !== "object") {
      return "";
    }
    current = (current as Record<string | number, unknown>)[segment];
  }

  if (current == null) {
    return "";
  }

  return String(current);
}

function applyPersonaFieldUpdate(
  persona: PersonaResponse,
  path: PersonaFieldPath,
  value: string | number,
): PersonaResponse {
  const next: PersonaResponse = {
    ...persona,
    hashtags: [...(persona.hashtags ?? [])],
    radarChart: { ...persona.radarChart },
    location: { ...persona.location },
    projectCompatibility: { ...persona.projectCompatibility },
  };

  let current: any = next;
  for (let index = 0; index < path.length - 1; index += 1) {
    const segment = path[index];
    const existing = current[segment];

    if (Array.isArray(existing)) {
      current[segment] = [...existing];
    } else if (existing && typeof existing === "object") {
      current[segment] = { ...existing };
    }

    current = current[segment];
  }

  current[path[path.length - 1]] = value;

  return next;
}

export function Persona() {
  const { personaId } = useParams();

  const {
    data: persona,
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["persona", personaId],
    queryFn: () => fetchPersonaById(personaId!),
    enabled: !!personaId,
  });

  const [editablePersona, setEditablePersona] = useState<PersonaResponse | null>(
    null,
  );
  const [fieldSelection, setFieldSelection] =
    useState<PersonaFieldSelection | null>(null);

  useEffect(() => {
    if (persona) {
      setEditablePersona(persona);
    }
  }, [persona]);

  const personaData = editablePersona ?? persona;

  const handleDialogClose = useCallback(() => {
    setFieldSelection(null);
  }, []);

  const handleFieldSave = useCallback(
    (payload: PersonaFieldEditPayload) => {
      setEditablePersona((prev) => {
        const base = prev ?? persona;
        if (!base) return prev;

        return applyPersonaFieldUpdate(base, payload.path, payload.value);
      });
    },
    [persona],
  );

  const handleFieldEdit = useCallback(
    (event: MouseEvent<HTMLElement>, config: PersonaFieldConfig) => {
      const base = editablePersona ?? persona;
      if (!base) return;

      const target = event.currentTarget as HTMLElement;
      const rect = target.getBoundingClientRect();

      const value = config.formatValue
        ? config.formatValue(base)
        : getValueFromPath(base, config.path);

      setFieldSelection({
        path: config.path,
        label: config.label,
        value,
        placeholder: config.placeholder,
        anchorRect: {
          top: rect.top,
          left: rect.left,
          width: rect.width,
          height: rect.height,
        },
        parse: config.parse,
      });
    },
    [editablePersona, persona],
  );

  const createFieldHandler = useCallback(
    (config: PersonaFieldConfig) =>
      (event: MouseEvent<HTMLElement>) => handleFieldEdit(event, config),
    [handleFieldEdit],
  );

  if (isLoading) {
    return <LoadingOverlay text="Carregando dados da persona..." />;
  }

  if (isError || !persona) {
    return <LoadingOverlay text="Erro ao carregar os dados da persona.." />;
  }

  if (!personaData) {
    return null;
  }

  const alignmentPercent = clampPercentage(
    Number(personaData.projectCompatibility.alinhamento_proposta_valor ?? 0),
  );

  const compatibilityMetrics = [
    {
      key: "maturidade_digital",
      path: ["projectCompatibility", "maturidade_digital"] as PersonaFieldPath,
      label: "Maturidade digital",
      placeholder: "Defina um valor de 0 a 5 para maturidade digital...",
      formatValue: (data: PersonaResponse) =>
        String(data.projectCompatibility.maturidade_digital),
      parse: parseNumber,
      percent: fivePointScaleToPercent(
        personaData.projectCompatibility.maturidade_digital,
      ),
    },
    {
      key: "agilidade_no_uso",
      path: ["projectCompatibility", "agilidade_no_uso"] as PersonaFieldPath,
      label: "Agilidade no uso",
      placeholder: "Defina um valor de 0 a 5 para agilidade no uso...",
      formatValue: (data: PersonaResponse) =>
        String(data.projectCompatibility.agilidade_no_uso),
      parse: parseNumber,
      percent: fivePointScaleToPercent(
        personaData.projectCompatibility.agilidade_no_uso,
      ),
    },
    {
      key: "nivel_friccao_aceitavel",
      path: ["projectCompatibility", "nivel_friccao_aceitavel"] as PersonaFieldPath,
      label: "Nível de fricção aceitável",
      placeholder: "Defina um valor de 0 a 5 para a fricção aceitável...",
      formatValue: (data: PersonaResponse) =>
        String(data.projectCompatibility.nivel_friccao_aceitavel),
      parse: parseNumber,
      percent: fivePointScaleToPercent(
        personaData.projectCompatibility.nivel_friccao_aceitavel,
      ),
    },
    {
      key: "nivel_friccao_nao_aceitavel",
      path: [
        "projectCompatibility",
        "nivel_friccao_nao_aceitavel",
      ] as PersonaFieldPath,
      label: "Nível de fricção não aceitável",
      placeholder:
        "Defina um valor de 0 a 5 para a fricção não aceitável...",
      formatValue: (data: PersonaResponse) =>
        String(data.projectCompatibility.nivel_friccao_nao_aceitavel),
      parse: parseNumber,
      percent: fivePointScaleToPercent(
        personaData.projectCompatibility.nivel_friccao_nao_aceitavel,
      ),
    },
    {
      key: "conexao_com_marca",
      path: ["projectCompatibility", "conexao_com_marca"] as PersonaFieldPath,
      label: "Conexão com marca",
      placeholder: "Defina um valor de 0 a 5 para conexão com a marca...",
      formatValue: (data: PersonaResponse) =>
        String(data.projectCompatibility.conexao_com_marca),
      parse: parseNumber,
      percent: fivePointScaleToPercent(
        personaData.projectCompatibility.conexao_com_marca,
      ),
    },
  ];

  const compatibilityAverage = Math.round(
    (alignmentPercent +
      compatibilityMetrics.reduce(
        (total, metric) => total + metric.percent,
        0,
      )) /
      (compatibilityMetrics.length + 1),
  );

  const locationSummaryItems = [
    {
      key: "habitantes",
      label: "Habitantes",
      value: personaData.location.habitantes,
      path: ["location", "habitantes"] as PersonaFieldPath,
      placeholder: "Descreva informações sobre os habitantes...",
    },
    {
      key: "regiao",
      label: "Região",
      value: personaData.location.regiao,
      path: ["location", "regiao"] as PersonaFieldPath,
      placeholder: "Atualize a região da persona...",
    },
  ];

  const locationDetails = [
    {
      key: "conectividade",
      title: "Conectividade",
      value: personaData.location.conectividade,
      path: ["location", "conectividade"] as PersonaFieldPath,
      placeholder: "Descreva o nível de conectividade...",
    },
    {
      key: "comportamento_consumo",
      title: "Comportamento de consumo",
      value: personaData.location.comportamento_consumo,
      path: ["location", "comportamento_consumo"] as PersonaFieldPath,
      placeholder: "Detalhe o comportamento de consumo...",
    },
    {
      key: "influencias_locais",
      title: "Influências locais",
      value: personaData.location.influencias_locais,
      path: ["location", "influencias_locais"] as PersonaFieldPath,
      placeholder: "Descreva as influências locais relevantes...",
    },
  ];

  return (
    <Layout personaId={personaData.id}>
      <div className="w-full overflow-x-hidden">
        <div
          className="
            grid gap-6
            grid-cols-1
            md:grid-cols-2
            lg:grid-cols-3
          "
        >
          <div className="flex flex-col gap-[22px] min-w-0">
            {/* Coluna 1 */}
            <div
              className="
                flex flex-col xl:flex-row
                items-center xl:items-start
                gap-6 xl:gap-[42px]
                mb-[10px]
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
                <Badge
                  className="bg-[var(--tiffany-blue)] w-fit mx-auto xl:mx-0"
                  asChild
                >
                  <button
                    type="button"
                    onClick={createFieldHandler({
                      path: ["rank"],
                      label: "Rank da persona",
                      placeholder: "Atualize o rank desta persona...",
                    })}
                    className="inline-flex items-center justify-center"
                  >
                    {personaData.rank}
                  </button>
                </Badge>

                <div className="flex flex-col">
                  <button
                    type="button"
                    className={`typo-h4 text-[var(--dark-charcoal)] ${focusRingClass} text-left`}
                    onClick={createFieldHandler({
                      path: ["name"],
                      label: "Nome da persona",
                      placeholder: "Atualize o nome da persona...",
                    })}
                  >
                    {personaData.name}
                  </button>
                  <button
                    type="button"
                    className={`typo-body-1 text-[var(--dark-charcoal)] ${focusRingClass} text-left`}
                    onClick={createFieldHandler({
                      path: ["type"],
                      label: "Tipo da persona",
                      placeholder: "Defina o arquétipo desta persona...",
                    })}
                  >
                    {personaData.type}
                  </button>
                </div>

                <div
                  className="
                    h-[2px]
                    w-[180px] sm:w-[220px] lg:w-[253px]
                    mx-auto xl:mx-0
                    bg-[linear-gradient(90deg,_#9124FF_4.27%,_#FF6682_63.34%,_#F2E461_113.12%)]
                  "
                />

                <button
                  type="button"
                  className={`typo-body-2 text-[var(--dark-charcoal)] ${focusRingClass} max-w-full xl:max-w-[480px] leading-snug text-left`}
                  onClick={createFieldHandler({
                    path: ["info"],
                    label: "Descrição da persona",
                    placeholder: "Atualize a descrição geral da persona...",
                  })}
                >
                  {personaData.info}
                </button>

                <Badge
                  className="
                    bg-white
                    typo-label text-[var(--dark-charcoal)]
                    !lowercase w-fit
                    mx-auto xl:mx-0
                  "
                  asChild
                >
                  <button
                    type="button"
                    onClick={createFieldHandler({
                      path: ["quote"],
                      label: "Citação da persona",
                      placeholder: "Edite a citação marcante da persona...",
                    })}
                    className="inline-flex items-center justify-center"
                  >
                    {personaData.quote}
                  </button>
                </Badge>
              </div>
            </div>

            {/* Cartões informativos abaixo */}
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-1 gap-[18px]">
              <PersonaInfoCard
                title="Comportamento Principal"
                text={personaData.mainBehavior}
                onClick={createFieldHandler({
                  path: ["mainBehavior"],
                  label: "Comportamento principal",
                  placeholder: "Atualize o comportamento principal...",
                })}
              />
              <PersonaInfoCard
                title="Motivação Principal"
                text={personaData.mainMotivation}
                onClick={createFieldHandler({
                  path: ["mainMotivation"],
                  label: "Motivação principal",
                  placeholder: "Descreva a principal motivação...",
                })}
              />
              <PersonaInfoCard
                title="Principal Dor ou Frustração"
                text={personaData.mainPainPoint}
                onClick={createFieldHandler({
                  path: ["mainPainPoint"],
                  label: "Principal dor ou frustração",
                  placeholder: "Registre a principal dor identificada...",
                })}
              />
              <PersonaInfoCard
                title="Objetivo Principal da Experiência"
                text={personaData.mainObjective}
                onClick={createFieldHandler({
                  path: ["mainObjective"],
                  label: "Objetivo principal",
                  placeholder: "Defina o objetivo principal da persona...",
                })}
              />
              <PersonaInfoCard
                title="Barreiras Cognitivas ou Atencionais"
                text={personaData.cognitiveBarriers}
                onClick={createFieldHandler({
                  path: ["cognitiveBarriers"],
                  label: "Barreiras cognitivas",
                  placeholder: "Descreva as principais barreiras cognitivas...",
                })}
              />
            </div>
          </div>

          {/* Coluna 2 */}
          <div className="flex flex-col gap-[22px] min-w-0">
            <div className="w-full bg-white rounded-[8px] flex flex-col items-center pt-[22px] px-[22px]">
              <span className="typo-h6 text-[var(--dark-charcoal)]">
                Tendência comportamental
              </span>
              <ComportamentalTendencyChart data={personaData.radarChart} />
            </div>

            <div className="flex flex-col gap-6 bg-white rounded-[8px] p-[22px]">
              <span className="typo-h6 text-[var(--dark-charcoal)]">
                Hashtags
              </span>
              <div className="flex flex-wrap gap-[9px]">
                {personaData.hashtags?.map((tag, idx) => (
                  <Badge
                    key={idx}
                    className="bg-[var(--tiffany-blue)] flex items-center gap-1"
                    asChild
                  >
                    <button
                      type="button"
                      onClick={createFieldHandler({
                        path: ["hashtags", idx],
                        label: `Hashtag ${idx + 1}`,
                        placeholder: "Edite o texto desta hashtag...",
                      })}
                      className="inline-flex items-center gap-1"
                    >
                      {tag}
                      <CloseSquare color="white" className="!size-4" />
                    </button>
                  </Badge>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-[8px] p-[22px] flex flex-col gap-3">
              <button
                type="button"
                className={`typo-h6 text-left text-[var(--dark-charcoal)] ${focusRingClass}`}
                onClick={createFieldHandler({
                  path: ["rank"],
                  label: "Rank da persona",
                  placeholder: "Atualize o rank desta persona...",
                })}
              >
                {personaData.rank}
              </button>
              <button
                type="button"
                className={`typo-body-2 text-left text-[var(--dark-charcoal)] ${focusRingClass}`}
                onClick={createFieldHandler({
                  path: ["rankDescription"],
                  label: "Descrição do rank",
                  placeholder: "Descreva o significado do rank...",
                })}
              >
                {personaData.rankDescription}
              </button>
            </div>

            <div className="bg-white rounded-[8px] p-[22px] flex flex-col gap-3">
              <span className="typo-h6 text-[var(--dark-charcoal)]">
                Linguagem Preferida e Tom de Comunicação
              </span>
              <button
                type="button"
                className={`typo-body-2 text-left text-[var(--dark-charcoal)] ${focusRingClass}`}
                onClick={createFieldHandler({
                  path: ["preferredLanguageTone"],
                  label: "Linguagem preferida",
                  placeholder: "Atualize o tom de comunicação preferido...",
                })}
              >
                {personaData.preferredLanguageTone}
              </button>
            </div>
          </div>

          {/* Coluna 3 */}
          <div className="flex flex-col gap-[22px] min-w-0">
            <div className="relative overflow-hidden rounded-[20px] bg-white p-6 sm:p-8">
              <div className="pointer-events-none absolute inset-0">
                <img
                  src={locationMapBackground}
                  alt=""
                  className="absolute inset-y-0 right-[-40px] h-[140%] max-h-none w-auto object-contain opacity-60"
                />
              </div>

              <div className="relative z-10 flex flex-col gap-6 text-left">
                <div className="flex flex-col gap-2">
                  <span className="typo-h6 text-[var(--dark-charcoal)]">
                    Localização
                  </span>
                  <button
                    type="button"
                    className={`typo-city text-left text-[var(--outer-space)] ${focusRingClass}`}
                    onClick={createFieldHandler({
                      path: ["location", "cidade"],
                      label: "Cidade",
                      placeholder: "Atualize a cidade da persona...",
                    })}
                  >
                    {personaData.location.cidade}
                  </button>
                  {locationSummaryItems.map((item) => (
                    <button
                      key={item.key}
                      type="button"
                      className={`typo-body-2 text-left text-[var(--sonic-silver)] leading-relaxed ${focusRingClass}`}
                      onClick={createFieldHandler({
                        path: item.path,
                        label: item.label,
                        placeholder: item.placeholder,
                      })}
                    >
                      {item.value}
                    </button>
                  ))}
                </div>

                <div className="flex flex-col gap-4">
                  {locationDetails.map((detail) => (
                    <div key={detail.key} className="flex flex-col gap-1">
                      <span className="typo-subtitle-2 text-[var(--outer-space)]">
                        {detail.title}
                      </span>
                      <button
                        type="button"
                        className={`typo-body-2 text-left text-[var(--sonic-silver)] leading-relaxed ${focusRingClass}`}
                        onClick={createFieldHandler({
                          path: detail.path,
                          label: detail.title,
                          placeholder: detail.placeholder,
                        })}
                      >
                        {detail.value}
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="bg-white rounded-[8px] p-[22px] flex flex-col gap-6">
              <div className="flex flex-col gap-4 rounded-[12px] bg-[var(--ghost-white)] p-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex flex-col gap-1">
                  <span className="typo-h6 text-[var(--dark-charcoal)]">
                    Compatibilidade com o projeto
                  </span>
                  <span className="typo-roboto-label text-[var(--sonic-silver)]">
                    Visão geral dos indicadores de aderência.
                  </span>
                </div>
                <div className="flex items-baseline gap-2">
                  <span className="typo-roboto-label text-[var(--sonic-silver)]">
                    Compatibilidade média
                  </span>
                  <span className="text-[42px] font-semibold leading-none text-[var(--dark-charcoal)]">
                    {compatibilityAverage}%
                  </span>
                </div>
              </div>

              <button
                type="button"
                className={`flex items-center justify-between gap-4 rounded-[12px] bg-[var(--ghost-white)] px-4 py-3 text-left ${focusRingClass}`}
                onClick={createFieldHandler({
                  path: ["projectCompatibility", "alinhamento_proposta_valor"],
                  label: "Alinhamento com proposta de valor",
                  placeholder: "Informe o percentual de alinhamento...",
                  formatValue: (data) =>
                    String(data.projectCompatibility.alinhamento_proposta_valor),
                  parse: parseNumber,
                })}
              >
                <span className="typo-roboto-label text-[var(--sonic-silver)] uppercase tracking-[0.08em]">
                  Alinhamento com proposta de valor
                </span>
                <span className="typo-h4 text-[var(--outer-space)]">
                  {alignmentPercent}%
                </span>
              </button>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {compatibilityMetrics.map((metric) => (
                  <PersonaAtribbutesCard
                    key={metric.key}
                    atribbuteName={metric.label}
                    progressLevel={metric.percent}
                    onClick={createFieldHandler({
                      path: metric.path,
                      label: metric.label,
                      placeholder: metric.placeholder,
                      formatValue: metric.formatValue,
                      parse: metric.parse,
                    })}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
      <PersonaFieldEditDialog
        selection={fieldSelection}
        onClose={handleDialogClose}
        onSave={handleFieldSave}
      />
    </Layout>
  );
}
