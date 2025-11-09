import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/design-system/atoms/dialog";
import { Button } from "@/design-system/atoms/button";
import { Progress } from "@/design-system/atoms/progress";
import { FormProvider, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { toast } from "sonner";
import { httpClient } from "@/services/httpClient";
import { isAxiosError } from "axios";
import { useProjectDialog } from "@/contexts/ProjectDialogContext";
import { useMemo, useState, type ComponentType } from "react";
import { CreateProjectSchema, type CreateProjectFormData } from "./CreateProjectSchema";
import { ProjectCategoryStep } from "./steps/ProjectCategoryStep";
import { ProjectConfigurationStep } from "./steps/ProjectConfigurationStep";
import { ProjectContextStep } from "./steps/ProjectContextStep";
import { ProjectBasicsStep } from "./steps/ProjectBasicsStep";

type StepDefinition = {
  title: string;
  subtitle: string;
  Component: ComponentType<any>;
  kind?: "context";
};

interface CreateProjectResponse {
  id: string;
}

interface CreateProjectParams {
  payload: CreateProjectFormData;
  attachments: File[];
}

export function CreateProjectDialog() {
  const { isOpen, closeDialog, currentStepIndex, handleNextStep, handlePrevStep } =
    useProjectDialog();

  const form = useForm<CreateProjectFormData>({
    resolver: zodResolver(CreateProjectSchema),
    defaultValues: {
      category: "discovery",
      orientation: "creative",
      language: "pt-BR",
      shareWithTeam: true,
      enableSmartSuggestions: true,
      allowExternalSources: true,
      enableAdaptiveInsights: true,
      prototypeLink: "",
      contextNotes: "",
      name: "",
      description: "",
    },
    mode: "onTouched",
  });

  const [referenceFiles, setReferenceFiles] = useState<File[]>([]);

  const steps = useMemo<StepDefinition[]>(
    () =>
      [
        {
          title: "Categorias do seu projeto",
          subtitle:
            "Selecione a categoria que melhor representa o objetivo do estudo para manter toda a equipe alinhada desde o início.",
          Component: ProjectCategoryStep,
        },
        {
          title: "Configurações do projeto",
          subtitle:
            "Ajuste tom, idioma e preferências para personalizar a jornada conforme o momento do seu time.",
          Component: ProjectConfigurationStep,
        },
        {
          title: "Contexto e fontes externas",
          subtitle:
            "Adicione materiais de apoio para enriquecer a geração de insights e manter o histórico em um só lugar.",
          Component: ProjectContextStep,
          kind: "context",
        },
        {
          title: "Informações básicas do projeto",
          subtitle:
            "Defina um nome e uma descrição para facilitar a identificação do projeto em artefatos e dashboards.",
          Component: ProjectBasicsStep,
        },
      ] as const,
    []
  );

  const stepFields: readonly (keyof CreateProjectFormData)[][] = useMemo(
    () => [
      ["category"],
      ["orientation", "language"],
      ["prototypeLink", "contextNotes"],
      ["name", "description"],
    ],
    []
  );

  const { mutateAsync: createProject, isPending } = useMutation({
    mutationFn: async ({ payload, attachments }: CreateProjectParams) => {
      const formData = new FormData();
      formData.append("category", payload.category);
      formData.append("orientation", payload.orientation);
      formData.append("language", payload.language);
      formData.append("shareWithTeam", String(payload.shareWithTeam));
      formData.append("enableSmartSuggestions", String(payload.enableSmartSuggestions));
      formData.append("allowExternalSources", String(payload.allowExternalSources));
      formData.append("enableAdaptiveInsights", String(payload.enableAdaptiveInsights));
      formData.append("prototypeLink", payload.prototypeLink ?? "");
      formData.append("contextNotes", payload.contextNotes ?? "");
      formData.append("name", payload.name);
      formData.append("description", payload.description ?? "");

      attachments.forEach((file) => {
        formData.append("files", file);
      });

      const { data } = await httpClient.post<CreateProjectResponse>("/project", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      return data;
    },
    onSuccess: () => {
      toast.success("Projeto criado com sucesso.");
    },
    onError: (error) => {
      if (isAxiosError(error)) {
        // eslint-disable-next-line no-console
        console.error(JSON.stringify(error.response?.data, null, 2));
        toast.error(error.response?.data?.message ?? "Erro ao criar projeto.");
      } else {
        toast.error("Erro ao criar projeto. Tente novamente.");
      }
    },
    onSettled: () => {
      setReferenceFiles([]);
    },
  });

  const safeStepIndex = Math.min(
    Math.max(currentStepIndex, 0),
    steps.length - 1
  );

  const currentStep = steps[safeStepIndex];
  const StepComponent = currentStep.Component;
  const isLastStep = safeStepIndex === steps.length - 1;
  const isFirstStep = safeStepIndex === 0;
  const progress = ((safeStepIndex + 1) / steps.length) * 100;

  function handleDialogClose() {
    form.reset();
    setReferenceFiles([]);
    closeDialog();
  }

  const handleSubmit = form.handleSubmit(async (formData) => {
    handleDialogClose();

    await createProject({
      payload: formData,
      attachments: referenceFiles,
    });
  });

  async function handleContinue() {
    const fields = stepFields[safeStepIndex] ?? [];
    const isValid = await form.trigger(fields as any, { shouldFocus: true });

    if (isValid) {
      handleNextStep();
    }
  }

  return (
    <form onSubmit={handleSubmit} id="create-project-form" noValidate>
      <Dialog
        open={isOpen}
        onOpenChange={(open) => {
          if (!open) handleDialogClose();
        }}
      >
        <DialogContent className="p-0 border-0 bg-transparent [&_button.absolute.right-4.top-4]:hidden">
          <div className="rounded-[12px] p-[1px] bg-[linear-gradient(90deg,#9124FF_4.27%,#FF6682_63.34%,#F2E461_113.12%)]">
            <div className="persona-modal flex flex-col items-start gap-[42px] rounded-[12px] bg-[var(--basic-ffffff,#FFF)] px-[22px] pt-[42px] pb-[12px]">
              <DialogHeader className="w-full">
                <DialogTitle className="typo-h6 text-[var(--dark-charcoal)]">
                  {currentStep.title}
                </DialogTitle>
                <DialogDescription className="typo-subtitle-2 text-[var(--dark-charcoal)]">
                  {currentStep.subtitle}
                </DialogDescription>
              </DialogHeader>

              <FormProvider {...form}>
                <div className="w-full">
                  {StepComponent === ProjectContextStep ? (
                    <ProjectContextStep
                      files={referenceFiles}
                      onAddFiles={(files) => {
                        setReferenceFiles((prev) => {
                          const map = new Map<string, File>();
                          [...prev, ...files].forEach((file) => map.set(`${file.name}-${file.size}`, file));
                          return Array.from(map.values());
                        });
                      }}
                      onRemoveFile={(fileKey) => {
                        setReferenceFiles((prev) =>
                          prev.filter(
                            (file) => `${file.name}-${file.size}` !== fileKey
                          )
                        );
                      }}
                    />
                  ) : (
                    <StepComponent />
                  )}
                </div>
              </FormProvider>

              <div className="flex w-full items-center justify-between gap-3">
                {isFirstStep ? (
                  <DialogClose asChild>
                    <Button
                      unstyled
                      type="button"
                      className="btn btn--round btn--md btn--white btn--hover-teal-border"
                    >
                      Cancelar
                    </Button>
                  </DialogClose>
                ) : (
                  <div className="flex flex-row items-center gap-3">
                    <Button
                      unstyled
                      type="button"
                      className="btn btn--round btn--md btn--white btn--hover-teal-border"
                      onClick={handlePrevStep}
                    >
                      Voltar
                    </Button>
                    <DialogClose asChild>
                      <Button
                        unstyled
                        type="button"
                        className="btn btn--round btn--md btn--white btn--hover-teal-border"
                        onClick={handleDialogClose}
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
                    form="create-project-form"
                    className="btn btn--round btn--md btn--degrade"
                    aria-label="Criar projeto"
                  >
                    {isPending ? "Criando…" : "Criar projeto"}
                  </Button>
                ) : (
                  <Button
                    unstyled
                    type="button"
                    className="btn btn--round btn--md btn--degrade"
                    onClick={handleContinue}
                    aria-label="Continuar"
                  >
                    Continuar
                  </Button>
                )}
              </div>

              <Progress className="w-full" value={progress} segments={steps.length} size="md" color="teal" />
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </form>
  );
}
