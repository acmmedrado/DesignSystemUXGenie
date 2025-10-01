import { Layout } from "../Persona/Layout";
import PersonaImage from "@/assets/persona-image.svg";
import ComportamentalTendencyChart from "@/design-system/components/comportamentalTendencyChart";
import type { PersonaResponse } from "@/design-system/components/CreatePersonaMultiStepDialog";
import { LoadingOverlay } from "@/design-system/components/loadingOverlay";
import { PersonaAtribbutesCard } from "@/design-system/components/personaAtribbutesCard";
import { PersonaInfoCard } from "@/design-system/components/personaInfoCard";
import { Badge } from "@/design-system/atoms/badge";
import { httpClient } from "@/services/httpClient";
import { useQuery } from "@tanstack/react-query";
import { CloseSquare } from "iconsax-reactjs";
import { useParams } from "react-router";

const fetchPersonaById = async (
  personaId: string
): Promise<PersonaResponse> => {
  const { data } = await httpClient.get(`/persona/${personaId}`);
  return data;
};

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

  if (isLoading) {
    return <LoadingOverlay text="Carregando dados da persona..." />;
  }

  if (isError || !persona) {
    return <LoadingOverlay text="Erro ao carregar os dados da persona.." />;
  }

  return (
    <Layout personaId={persona?.id}>
      <div className="flex flex-row gap-6">
        <div className="flex flex-col flex-1 gap-[22px] min-w-[720px]">
          <div className="flex flex-row items-center gap-[42px] mb-[10px]">
            <img
              src={PersonaImage}
              className="size-[215px]"
              alt="Ilustração da Persona"
            />
            <div className="flex flex-col gap-3">
              <Badge className="bg-[var(--tiffany-blue)] w-fit">
                {persona.rank}
              </Badge>
              <div className="flex flex-col">
                <span className="typo-h4 text-[var(--dark-charcoal)]">
                  {persona.name}
                </span>
                <span className="typo-body-1 text-[var(--dark-charcoal)]">
                  {persona.type}
                </span>
              </div>
              <div className="w-[253px] h-[2px] bg-[linear-gradient(90deg,_#9124FF_4.27%,_#FF6682_63.34%,_#F2E461_113.12%)]" />
              <span className="typo-body-2 w-[482px] text-[var(--dark-charcoal)]">
                {persona.info}
              </span>
              <Badge className="bg-white typo-label text-[var(--dark-charcoal)] !lowercase w-fit">
                {persona.quote}
              </Badge>
            </div>
          </div>

          <PersonaInfoCard
            title="Comportamento Principal"
            text={persona.mainBehavior}
          />
          <PersonaInfoCard
            title="Motivação Principal"
            text={persona.mainMotivation}
          />
          <PersonaInfoCard
            title="Principal Dor ou Frustração"
            text={persona.mainPainPoint}
          />
          <PersonaInfoCard
            title="Objetivo Principal da Experiência"
            text={persona.mainObjective}
          />
          <PersonaInfoCard
            title="Barreiras Cognitivas ou Atencionais"
            text={persona.cognitiveBarriers}
          />
        </div>
        <div className="flex flex-col w-[600px] rounded-[8px] gap-[22px] flex-shrink-0">
          <div className="w-full h-[calc(100%-18px)] flex-col gap-6 bg-white rounded-[8px] flex items-center justify-center pt-[22px] px-[22px]">
            <span className="typo-h6 text-[var(--dark-charcoal)]">
              Tendência comportamental
            </span>
            <ComportamentalTendencyChart data={persona.radarChart} />
          </div>
          <div className="w-full h-full bg-transparent rounded-[8px] flex flex-col gap-6">
            <div className="flex flex-col gap-6 items-start size-full bg-white rounded-[8px] p-[22px]">
              <span className="typo-h6 text-[var(--dark-charcoal)]">
                Hashtags
              </span>
              <div className="flex flex-row flex-wrap gap-[9px]">
                {persona.hashtags?.map((tag, index) => (
                  <Badge key={index} className="bg-[var(--tiffany-blue)]">
                    {tag}
                    <CloseSquare color="white" className="!size-4" />
                  </Badge>
                ))}
              </div>
            </div>

            <div className="flex flex-col bg-white p-[22px] items-start gap-3 rounded-[8px]">
              <span className="typo-h6 text-[var(--dark-charcoal)]">
                {persona.rank}
              </span>
              <span className="typo-body-2 text-[var(--dark-charcoal)] rounded-[8px]">
                {persona.rankDescription}
              </span>
            </div>

            <div className="flex flex-col bg-white p-[22px] items-start gap-3 rounded-[8px]">
              <span className="typo-h6 text-[var(--dark-charcoal)]">
                Linguagem Preferida e Tom de Comunicação
              </span>
              <span className="typo-body-2 text-[var(--dark-charcoal)] rounded-[8px]">
                {persona.preferredLanguageTone}
              </span>
            </div>
          </div>
        </div>
        <div className="flex flex-col w-[600px] rounded-[8px] gap-[22px] flex-shrink-0">
          <div className="flex flex-col items-start w-full h-auto bg-white rounded-[8px] p-[22px] gap-6">
            <span className="typo-h6 text-[var(--dark-charcoal)]">
              Localização
            </span>
            <div className="flex flex-col">
              <span className="typo-city text-[var(--outer-space)]">
                {persona.location.cidade}
              </span>
              <span className="typo-roboto-label text-[var(--sonic-silver)]">
                {persona.location.habitantes}
              </span>
            </div>
            <span className="typo-roboto-label text-[var(--sonic-silver)]">
              {persona.location.regiao}
            </span>
            <div className="flex flex-col gap-3">
              <span className="typo-subtitle-1 text-[var(--dark-charcoal)]">
                Conectividade
              </span>
              <span className="typo-roboto-label text-[var(--sonic-silver)]">
                {persona.location.conectividade}
              </span>
            </div>
            <div className="flex flex-col gap-3">
              <span className="typo-subtitle-1 text-[var(--dark-charcoal)]">
                Comportamento de Consumo
              </span>
              <span className="typo-roboto-label text-[var(--sonic-silver)]">
                {persona.location.comportamento_consumo}
              </span>
            </div>
            <div className="flex flex-col gap-3">
              <span className="typo-subtitle-1 text-[var(--dark-charcoal)]">
                Influências Locais
              </span>
              <span className="typo-roboto-label text-[var(--sonic-silver)]">
                {persona.location.influencias_locais}
              </span>
            </div>
          </div>
          <div className="flex flex-col w-full h-full bg-white rounded-[8px] p-[22px] justify-between">
            <div className="flex flex-row items-center justify-between w-full">
              <span className="typo-h6 text-[var(--dark-charcoal)] w-[164px]">
                Compatibilidade com o projeto
              </span>
              <div className="flex flex-row gap-3 items-center">
                <span className="typo-roboto-label text-[var(--sonic-silver)] w-[106px]">
                  Alinhamento com proposta de valor
                </span>
                <span className="project-compatibility-percentage text-[var(--outer-space)]">
                  {persona.projectCompatibility.alinhamento_proposta_valor}%
                </span>
              </div>
            </div>

            <div className="flex flex-col gap-6">
              <PersonaAtribbutesCard
                atribbuteName="Maturidade digital"
                progressLevel={
                  (persona.projectCompatibility.maturidade_digital / 5) * 100
                }
              />
              <PersonaAtribbutesCard
                atribbuteName="Agilidade no Uso"
                progressLevel={
                  (persona.projectCompatibility.agilidade_no_uso / 5) * 100
                }
              />
              <PersonaAtribbutesCard
                atribbuteName="Nível de Fricção Aceitável"
                progressLevel={
                  (persona.projectCompatibility.nivel_friccao_aceitavel / 5) *
                  100
                }
              />
              <PersonaAtribbutesCard
                atribbuteName="Nível de Fricção Aceitável"
                progressLevel={
                  (persona.projectCompatibility.nivel_friccao_nao_aceitavel /
                    5) *
                  100
                }
              />
              <PersonaAtribbutesCard
                atribbuteName="Conexão com Marca"
                progressLevel={
                  (persona.projectCompatibility.conexao_com_marca / 5) * 100
                }
              />
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
