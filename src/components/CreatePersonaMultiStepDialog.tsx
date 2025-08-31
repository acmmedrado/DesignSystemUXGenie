import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "./ui/button";
import { zodResolver } from "@hookform/resolvers/zod";
import { FormProvider, useForm } from "react-hook-form";
import { PersonaDataStep } from "./CreatePersonaSteps/PersonaDataStep";
import { ArrowLeft } from "iconsax-reactjs";
import { CreatePersonaSchema } from "./CreatePersonaSteps/CreatePersonaSchema";
import { PersonaBehaviorStep } from "./CreatePersonaSteps/PersonaBehaviorStep";
import { Progress } from "./ui/progress";
import { PersonaMotivationStep } from "./CreatePersonaSteps/PersonaMotivationStep";
import { PersonaFrustrationStep } from "./CreatePersonaSteps/PersonaFrustrationStep";
import { PersonaObjectiveStep } from "./CreatePersonaSteps/PersonaObjectiveStep";
import { useMultiStepDialog } from "@/contexts/MultiStepDialogContext";
import { useMutation } from "@tanstack/react-query";
import { httpClient } from "@/services/httpClient";
import { isAxiosError } from "axios";
import { useFilesContext } from "@/contexts/FileContext";
import { useNavigate } from "react-router";
import { LoadingOverlay } from "./loadingOverlay";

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
}

export function CreatePersonaMultiStepDialog() {
  const { files } = useFilesContext();

  const {
    isOpen,
    closeDialog,
    currentStepIndex,
    handleNextStep,
    handlePrevStep,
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
  ];

  function handleDialogClose() {
    form.reset();
    closeDialog();
  }

  const { mutateAsync: createPersona, isPending } = useMutation({
    mutationFn: async (
      params: CreatePersonaParams
    ): Promise<PersonaResponse> => {
      const formData = new FormData();

      // JSON em campos separados (o Nest agora lê como body + @UploadedFiles)
      formData.append("name", params.name);
      formData.append("age", String(params.age));
      formData.append("gender", params.gender);
      formData.append("occupation", params.occupation);
      formData.append("behavior", params.behavior);
      formData.append("motivation", params.motivation);
      formData.append("frustration", params.frustration);
      formData.append("objective", params.objective);

      // Arquivos
      if (params.files && params.files.length > 0) {
        params.files.forEach((file) => {
          formData.append("files", file);
        });
      }

      const { data } = await httpClient.post("/persona", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      return data;
    },
    onSuccess: (data) => {
      navigate(`/persona/${data.id}`);
    },
    onError: (error) => {
      if (isAxiosError(error)) {
        console.log(JSON.stringify(error.response?.data, null, 2));
      }
      alert("Erro ao criar persona. Tente novamente.");
    },
  });

  const handleSubmit = form.handleSubmit(async (formData) => {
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
      files: files,
    });
  });

  const currentStep = steps[currentStepIndex];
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
            if (!open) {
              handleDialogClose();
            }
          }}
        >
          <DialogContent className="flex flex-col bg-white px-[22px] pt-[42px] pb-3">
            <DialogHeader>
              <DialogTitle className="typo-h6 text-[var(--dark-charcoal)]">
                {currentStep.title}
              </DialogTitle>
              <DialogDescription className="typo-subtitle-2 text-[var(--dark-charcoal)]">
                {currentStep.subtitle}
              </DialogDescription>
            </DialogHeader>
            <FormProvider {...form}>
              <CurrentComponent />
            </FormProvider>
            <div className="flex flex-row items-center justify-between w-full">
              {isFirstStep ? (
                <DialogClose asChild>
                  <Button variant={"bg-ghost-white"}>Cancelar</Button>
                </DialogClose>
              ) : (
                <div className="flex flex-row gap-3 items-center">
                  <Button variant={"icon-rounded"} onClick={handlePrevStep}>
                    <ArrowLeft size="20" color="var(--verdigris)" />
                  </Button>
                  <DialogClose asChild>
                    <Button variant={"bg-ghost-white"}>Cancelar</Button>
                  </DialogClose>
                </div>
              )}

              {isLastStep ? (
                <Button
                  variant={"bg-gradient-full-rounded"}
                  type="submit"
                  form="create-persona-form"
                >
                  Criar Persona
                </Button>
              ) : (
                <Button
                  variant={"bg-gradient-full-rounded"}
                  onClick={handleNextStep}
                >
                  Continuar
                </Button>
              )}
            </div>
            <Progress value={progress} />
          </DialogContent>
        </Dialog>
      </form>
      {isPending && (
        <LoadingOverlay text="Criando sua persona, por favor aguarde..." />
      )}
    </>
  );
}
