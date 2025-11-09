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
import { useCallback, useMemo, useState, type ComponentType } from "react";
import {
  CreateProjectSchema,
  type CreateProjectFormData,
  type ProjectExternalFile,
} from "./CreateProjectSchema";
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

type ProjectCategoryType = CreateProjectFormData["category"]["type"];

interface CreateProjectPayload {
  category: { type: ProjectCategoryType };
  basic_info: {
    name: string;
    description?: string;
  };
  context: {
    external_files: ProjectExternalFile[];
    prototype_link?: string;
    allow_external_sources: boolean;
  };
  settings: CreateProjectFormData["settings"];
}

interface CreateProjectParams {
  payload: CreateProjectPayload;
  attachments: File[];
}

type ProjectReferenceFileEntry = {
  key: string;
  file: File;
  meta: ProjectExternalFile;
};

export function CreateProjectDialog() {
  const { isOpen, closeDialog, currentStepIndex, handleNextStep, handlePrevStep } =
    useProjectDialog();

  const form = useForm<CreateProjectFormData>({
    resolver: zodResolver(CreateProjectSchema),
    defaultValues: {
      category: {
        type: undefined as unknown as ProjectCategoryType,
      },
      basic_info: {
        name: "",
        description: "",
      },
      context: {
        external_files: [],
        prototype_link: "",
        allow_external_sources: true,
      },
      settings: {
        creation_style: {
          concise: true,
          exploratory: false,
        },
        language: "Português",
      },
    },
    mode: "onTouched",
  });

  const [referenceFiles, setReferenceFiles] = useState<ProjectReferenceFileEntry[]>([]);

  const handleDialogClose = useCallback(() => {
    form.reset();
    setReferenceFiles([]);
    closeDialog();
  }, [closeDialog, form]);

  const syncExternalFilesField = useCallback(
    (entries: ProjectReferenceFileEntry[]) => {
      form.setValue(
        "context.external_files",
        entries.map((entry) => entry.meta),
        {
          shouldDirty: true,
          shouldValidate: false,
        }
      );
    },
    [form]
  );

  const steps = useMemo<StepDefinition[]>(
    () =>
      [
        {
          title: "Categoria do projeto",
          subtitle:
            "Selecione a categoria que melhor representa o objetivo do estudo para manter toda a equipe alinhada desde o início.",
          Component: ProjectCategoryStep,
        },
        {
          title: "Informações básicas",
          subtitle:
            "Defina nome e objetivo para identificar rapidamente o projeto em relatórios e jornadas.",
          Component: ProjectBasicsStep,
        },
        {
          title: "Contexto e fontes externas",
          subtitle:
            "Adicione materiais de apoio para enriquecer a geração de insights e manter o histórico em um só lugar.",
          Component: ProjectContextStep,
          kind: "context",
        },
        {
          title: "Configurações do projeto",
          subtitle:
            "Defina idioma e estilo de respostas para personalizar a atuação da IA durante a criação.",
          Component: ProjectConfigurationStep,
        },
      ] as const,
    []
  );

  const stepFields = useMemo(
    () =>
      [
        ["category.type"],
        ["basic_info.name", "basic_info.description"],
        ["context.prototype_link", "context.allow_external_sources"],
        [
          "settings.creation_style.concise",
          "settings.creation_style.exploratory",
          "settings.language",
        ],
      ] as const,
    []
  );

  const { mutateAsync: createProject, isPending } = useMutation({
    mutationFn: async ({ payload, attachments }: CreateProjectParams) => {
      const buildFormData = () => {
        const formData = new FormData();
        formData.append("payload", JSON.stringify(payload));

        attachments.forEach((file) => {
          formData.append("files", file);
        });

        return formData;
      };

      try {
        const { data } = await httpClient.post<CreateProjectResponse>(
          "/project",
          buildFormData(),
          {
            headers: { "Content-Type": "multipart/form-data" },
          }
        );

        return data;
      } catch (error) {
        if (isAxiosError(error) && error.response?.status === 404) {
          const { data } = await httpClient.post<CreateProjectResponse>(
            "/projects",
            buildFormData(),
            {
              headers: { "Content-Type": "multipart/form-data" },
            }
          );

          return data;
        }

        throw error;
      }
    },
    onSuccess: () => {
      toast.success("Projeto criado com sucesso.");
      handleDialogClose();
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

  const handleSubmit = form.handleSubmit(async (formData) => {
    try {
      await createProject({
        payload: {
          category: {
            type: formData.category.type,
          },
          basic_info: {
            name: formData.basic_info.name,
            description: formData.basic_info.description?.trim()
              ? formData.basic_info.description
              : undefined,
          },
          context: {
            external_files: formData.context.external_files,
            prototype_link: formData.context.prototype_link?.trim()
              ? formData.context.prototype_link
              : undefined,
            allow_external_sources: formData.context.allow_external_sources,
          },
          settings: formData.settings,
        },
        attachments: referenceFiles.map((entry) => entry.file),
      });
    } catch (error) {
      // Errors are handled by the mutation callbacks.
      if (import.meta.env.DEV) {
        // eslint-disable-next-line no-console
        console.debug("createProject mutation failed", error);
      }
    }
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
                        if (!files.length) return;
                        setReferenceFiles((prev) => {
                          const entriesMap = new Map<string, ProjectReferenceFileEntry>();
                          prev.forEach((entry) => {
                            entriesMap.set(entry.key, entry);
                          });

                          files.forEach((file) => {
                            const key = `${file.name}-${file.size}`;

                            if (entriesMap.has(key)) return;

                            entriesMap.set(key, {
                              key,
                              file,
                              meta: {
                                file_name: file.name,
                                file_url: "",
                                status: "pending",
                                uploaded_at: new Date().toISOString(),
                                uploaded_by: "Você",
                              },
                            });
                          });

                          const nextEntries = Array.from(entriesMap.values());
                          syncExternalFilesField(nextEntries);
                          return nextEntries;
                        });
                      }}
                      onRemoveFile={(fileKey) => {
                        setReferenceFiles((prev) => {
                          const nextEntries = prev.filter((entry) => entry.key !== fileKey);
                          syncExternalFilesField(nextEntries);
                          return nextEntries;
                        });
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
