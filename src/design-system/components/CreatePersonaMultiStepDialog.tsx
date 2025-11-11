import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/design-system/atoms/dialog";
import { Button } from "@/design-system/atoms/button";
import { zodResolver } from "@hookform/resolvers/zod";
import { FormProvider, useForm } from "react-hook-form";
import { PersonaDataStep } from "./create-persona/CreatePersonaSteps/PersonaDataStep";
import IcoArrowLeftVariant from "@/design-system/icons/IcoArrowLeftVariant";
import { CreatePersonaSchema } from "./create-persona/CreatePersonaSteps/CreatePersonaSchema";
import { PersonaBehaviorStep } from "./create-persona/CreatePersonaSteps/PersonaBehaviorStep";
import { Progress } from "@/design-system/atoms/progress";
import { PersonaMotivationStep } from "./create-persona/CreatePersonaSteps/PersonaMotivationStep";
import { PersonaFrustrationStep } from "./create-persona/CreatePersonaSteps/PersonaFrustrationStep";
import { PersonaObjectiveStep } from "./create-persona/CreatePersonaSteps/PersonaObjectiveStep";
import { useMultiStepDialog } from "@/contexts/MultiStepDialogContext";
import { useMutation } from "@tanstack/react-query";
import { httpClient } from "@/services/httpClient";
import { useFilesContext } from "@/contexts/FileContext";
import { useNavigate } from "react-router-dom";
import { LoadingOverlay } from "@/design-system/atoms/loadingOverlay";
import { toast } from "sonner";
import { parseApiError } from "@/lib/parse-api-error";

export interface RadarChartData {
  usabilidade: number;
  planejamento: number;
  impulsividade: number;
  estimulo_visual: number;
  valor_financeiro: number;
  autonomia_digital: number;
  recompensa_rapida: number;
  influencia_digital: number;
  relevancia_conteudo: number;
}

interface LocationData {
  cidade: string;
  regiao: string;
  habitantes: string;
  conectividade: string;
  influencias_locais: string;
  comportamento_consumo: string;
}

interface ProjectCompatibilityData {
  agilidade_no_uso: number;
  conexao_com_marca: number;
  maturidade_digital: number;
  nivel_friccao_aceitavel: number;
  alinhamento_proposta_valor: number;
  nivel_friccao_nao_aceitavel: number;
}

export interface PersonaResponse {
  id: string;
  name: string;
  gender: "male" | "female" | "other";
  type: string;
  characteristic: string;
  info: string;
  quote: string;
  mainBehavior: string;
  mainMotivation: string;
  mainPainPoint: string;
  mainObjective: string;
  cognitiveBarriers: string;
  hashtags: string[];
  isPrimary: boolean;
  rank: string;
  rankDescription: string;
  preferredLanguageTone: string;
  radarChart: RadarChartData;
  location: LocationData;
  projectCompatibility: ProjectCompatibilityData;
  createdAt: string;
}

interface CreatePersonaParams {
  name: string;
  age: number;
  gender: "male" | "female" | "other";
  occupation: string;
  behavior: string;
  motivation: string;
  frustration: string;
  objective: string;
  files: File[];
  projectId: string;
}

export function CreatePersonaMultiStepDialog() {
  const { files = [] } = useFilesContext();

  const {
    isOpen,
    closeDialog,
    currentStepIndex,
    handleNextStep,
    handlePrevStep,
    projectId,
  } = useMultiStepDialog();

  const navigate = useNavigate();

  const form = useForm({
    resolver: zodResolver(CreatePersonaSchema),
  });

  const steps = [
    {
      title: "Crie a base da sua descoberta",
      subtitle:
        "Para iniciar o estudo, defina uma Persona que represente o perfil do usuário que você deseja explorar. Ela será utilizada para simulações inteligentes e geração de artefatos personalizados.",
      Component: PersonaDataStep,
    },
    {
      title: "Identifique o comportamento principal",
      subtitle:
        "Descreva o padrão de comportamento mais marcante da Persona no contexto de uso que será explorado. Isso orienta a geração de respostas mais realistas.",
      Component: PersonaBehaviorStep,
    },
    {
      title: "Descreva a motivação principal",
      subtitle:
        "Aponte o que mais impulsiona a Persona a agir, seus desejos ou necessidades mais fortes no contexto da interação.",
      Component: PersonaMotivationStep,
    },
    {
      title: "Relate a principal dor ou frustração",
      subtitle:
        "Indique o principal obstáculo, dificuldade ou incômodo que a Persona enfrenta. Compreender essas barreiras é essencial para identificar oportunidades de melhoria.",
      Component: PersonaFrustrationStep,
    },
    {
      title: "Defina o objetivo principal da experiência",
      subtitle:
        "Especifique o principal resultado que a Persona deseja alcançar na interação, considerando suas motivações e necessidades.",
      Component: PersonaObjectiveStep,
    },
  ] as const;

  function handleDialogClose() {
    form.reset();
    closeDialog();
  }

  const { mutateAsync: createPersona, isPending } = useMutation({
    mutationFn: async (
      params: CreatePersonaParams
    ): Promise<PersonaResponse> => {
      const formData = new FormData();

      formData.append("name", params.name);
      formData.append("age", String(params.age));
      formData.append("gender", params.gender);
      formData.append("occupation", params.occupation);
      formData.append("behavior", params.behavior);
      formData.append("motivation", params.motivation);
      formData.append("frustration", params.frustration);
      formData.append("objective", params.objective);

      if (params.files.length > 0) {
        params.files.forEach((file) => {
          formData.append("files", file);
        });
      }

      formData.append("projectId", params.projectId);
      formData.append("project_id", params.projectId);

      const { data } = await httpClient.post("/persona", formData, {
        headers: { "Content-Type": "multipart/form-data" },
        params: { projectId: params.projectId },
      });

      return data;
    },
    onSuccess: (data) => {
      navigate(`/persona/${data.id}`);
    },
    onError: (error) => {
      console.error("Failed to create persona from dialog.", error);
      const { title, description } = parseApiError(error, {
        fallbackMessage: "Erro ao criar persona.",
        unexpectedMessage: "Erro ao criar persona. Tente novamente.",
      });

      toast.error(title, description ? { description } : undefined);
    },
  });

  const handleSubmit = form.handleSubmit(async (formData) => {
    const dialogProjectId = projectId?.trim();
    if (!dialogProjectId) {
      toast.error("Selecione um projeto para criar a persona.");
      return;
    }

    handleDialogClose();
    await createPersona({
      name: formData.name,
      age: Number(formData.age),
      gender: formData.gender,
      occupation: formData.occupation,
      behavior: formData.behavior,
      motivation: formData.motivation,
      frustration: formData.frustration,
      objective: formData.objective,
      files,
      projectId: dialogProjectId,
    });
  });

  const CurrentComponent = steps[currentStepIndex].Component;
  const isLastStep = currentStepIndex === steps.length - 1;
  const isFirstStep = currentStepIndex === 0;
  const progress = ((currentStepIndex + 1) / steps.length) * 100;

  return (
    <>
      <form onSubmit={handleSubmit} id="create-persona-form">
        <Dialog
          open={isOpen}
          onOpenChange={(open) => {
            if (!open) handleDialogClose();
          }}
        >
          {/* esconde o X padrão do shadcn por seletor */}
          <DialogContent className="p-0 border-0 bg-transparent [&_button.absolute.right-4.top-4]:hidden">
            {/* borda em degradê */}
            <div className="rounded-[12px] p-[1px] bg-[linear-gradient(90deg,_#9124FF_4.27%,_#FF6682_63.34%,_#F2E461_113.12%)]">
              <div className="persona-modal flex flex-col items-start px-[22px] pt-[42px] pb-[12px] gap-[42px] rounded-[12px] bg-[var(--basic-ffffff,#FFF)]">
                <DialogHeader className="w-full">
                  <DialogTitle className="typo-h6 text-[var(--dark-charcoal)]">
                    {steps[currentStepIndex].title}
                  </DialogTitle>
                  <DialogDescription className="typo-subtitle-2 text-[var(--dark-charcoal)]">
                    {steps[currentStepIndex].subtitle}
                  </DialogDescription>
                </DialogHeader>

                <FormProvider {...form}>
                  {/* força o conteúdo do step a ocupar toda a largura */}
                  <div className="w-full">
                    <CurrentComponent />
                  </div>
                </FormProvider>

                <div className="flex w-full items-center justify-between">
                  {isFirstStep ? (
                    <DialogClose asChild>
                      <Button
                        unstyled
                        type="button"
                        className="btn btn--round btn--md btn--white btn--hover-teal-border"
                        aria-label="Cancelar"
                      >
                        Cancelar
                      </Button>
                    </DialogClose>
                  ) : (
                    <div className="flex flex-row items-center gap-3">
                      <Button
                        unstyled
                        type="button"
                        aria-label="Voltar"
                        onClick={handlePrevStep}
                        className="btn btn--icon-only btn--white btn--hover-teal-border"
                      >
                        <IcoArrowLeftVariant size={20} color="currentColor" />
                      </Button>

                      <DialogClose asChild>
                        <Button
                          unstyled
                          type="button"
                          className="btn btn--round btn--md btn--white btn--hover-teal-border"
                          aria-label="Cancelar"
                        >
                          Cancelar
                        </Button>
                      </DialogClose>
                    </div>
                  )}

                  {isLastStep ? (
                    <Button
                      unstyled
                      type="submit"
                      form="create-persona-form"
                      className="btn btn--round btn--md btn--degrade"
                      aria-label="Criar Persona"
                    >
                      Criar Persona
                    </Button>
                  ) : (
                    <Button
                      unstyled
                      type="button"
                      className="btn btn--round btn--md btn--degrade"
                      onClick={handleNextStep}
                      aria-label="Continuar"
                    >
                      Continuar
                    </Button>
                  )}
                </div>

                <Progress
                  className="w-full"
                  value={progress}
                  segments={5}
                  size="md"
                  color="teal"
                />
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </form>

      {isPending && (
        <LoadingOverlay text="Criando sua persona, por favor aguarde..." />
      )}
    </>
  );
}
