import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/design-system/atoms/dialog";
import { Button } from "@/design-system/atoms/button";
import { Progress } from "@/design-system/atoms/progress";
import { FormProvider, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { httpClient } from "@/services/httpClient";
import { isAxiosError } from "axios";
import { useProjectDialog } from "@/contexts/ProjectDialogContext";
import { uploadProjectExternalFile } from "@/services/project-external-files";
import { updateProject, type ProjectRecord } from "@/services/projects";
import {
  useCallback,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  type ComponentType,
  type KeyboardEvent,
} from "react";
import {
  CreateProjectSchema,
  type CreateProjectFormData,
  type ProjectExternalFile,
} from "./CreateProjectSchema";
import { ProjectCategoryStep } from "./steps/ProjectCategoryStep";
import { ProjectConfigurationStep } from "./steps/ProjectConfigurationStep";
import { ProjectContextStep } from "./steps/ProjectContextStep";
import { ProjectBasicsStep } from "./steps/ProjectBasicsStep";
import IcoArrowLeftVariant from "@/design-system/icons/IcoArrowLeftVariant";
import { ConfirmExitDialog } from "@/design-system/components/modals/ConfirmExitDialog";
import { parseApiError } from "@/lib/parse-api-error";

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

type ProjectReferenceFileState = "uploaded" | "uploading" | "error";

type ProjectReferenceFileEntry = {
  key: string;
  file: File | null;
  meta: ProjectExternalFile;
  state: ProjectReferenceFileState;
};

const PROJECT_DRAFT_STORAGE_KEY = "uxg.createProjectDialog.draft.v1";
const SAVE_DEBOUNCE_MS = 300;

const createReferenceKey = () => {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
    return crypto.randomUUID();
  }

  return `ref-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
};

const getDefaultProjectValues = (): CreateProjectFormData => ({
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
});

const allowedCategories: ProjectCategoryType[] = [
  "Discovery",
  "Prototipação",
  "Validação",
  "Acompanhamento",
];

const normalizeCategoryType = (
  value: string | undefined
): ProjectCategoryType => {
  if (value && allowedCategories.includes(value as ProjectCategoryType)) {
    return value as ProjectCategoryType;
  }

  return undefined as unknown as ProjectCategoryType;
};

const mapProjectToFormValues = (
  project: ProjectRecord
): CreateProjectFormData => {
  const defaults = getDefaultProjectValues();

  const externalFiles: ProjectExternalFile[] =
    project.context?.external_files?.map((file) => ({
      file_name: file?.file_name ?? "",
      file_url: file?.file_url ?? "",
      status: file?.status ?? "",
      uploaded_at: file?.uploaded_at ?? "",
      uploaded_by: file?.uploaded_by ?? "",
    })) ?? [];

  return {
    category: {
      type: normalizeCategoryType(project.category?.type),
    },
    basic_info: {
      name: project.basicInfo?.name ?? project.name ?? "",
      description:
        project.basicInfo?.description ?? project.description ?? "",
    },
    context: {
      external_files: externalFiles,
      prototype_link: project.context?.prototype_link ?? "",
      allow_external_sources:
        project.context?.allow_external_sources ??
        defaults.context.allow_external_sources,
    },
    settings: {
      creation_style: {
        concise:
          project.settings?.creation_style?.concise ??
          defaults.settings.creation_style.concise,
        exploratory:
          project.settings?.creation_style?.exploratory ??
          defaults.settings.creation_style.exploratory,
      },
      language: project.settings?.language ?? defaults.settings.language,
    },
  };
};

export function CreateProjectDialog() {
  const {
    isOpen,
    closeDialog,
    currentStepIndex,
    handleNextStep,
    handlePrevStep,
    mode,
    editingProject,
  } = useProjectDialog();

  const defaultValuesRef = useRef<CreateProjectFormData>(
    getDefaultProjectValues()
  );

  const saveTimerRef = useRef<number | null>(null);
  const autosaveEnabledRef = useRef(true);
  const requestAbortRef = useRef<AbortController | null>(null);
  const queryClient = useQueryClient();

  const form = useForm<CreateProjectFormData>({
    resolver: zodResolver(CreateProjectSchema),
    defaultValues: defaultValuesRef.current,
    mode: "onTouched",
  });

  const [referenceFiles, setReferenceFiles] = useState<ProjectReferenceFileEntry[]>([]);
  const [confirmCloseOpen, setConfirmCloseOpen] = useState(false);

  const suppressOnOpenChangeRef = useRef(false);
  const stepHeadingRef = useRef<HTMLHeadingElement | null>(null);
  const titleId = useId();
  const descId = useId();

  const clearDraft = useCallback(() => {
    try {
      localStorage.removeItem(PROJECT_DRAFT_STORAGE_KEY);
    } catch {}
  }, []);

  const syncExternalFilesField = useCallback(
    (
      entries: ProjectReferenceFileEntry[],
      options?: { shouldDirty?: boolean }
    ) => {
      const normalizedEntries = entries
        .filter((entry) => {
          if (entry.state !== "uploaded") {
            return false;
          }

          const url = entry.meta.file_url?.trim();
          return Boolean(url && /^https?:\/\//i.test(url));
        })
        .map((entry) => entry.meta);

      form.setValue(
        "context.external_files",
        normalizedEntries,
        {
          shouldDirty: options?.shouldDirty ?? true,
          shouldValidate: false,
        }
      );
    },
    [form]
  );

  const handleReferenceFileUpload = useCallback(
    async (entryKey: string, file: File) => {
      try {
        const result = await uploadProjectExternalFile(file, {
          projectId: mode === "edit" ? editingProject?.id : undefined,
        });

        setReferenceFiles((prev) => {
          const next = prev.map((entry) => {
            if (entry.key !== entryKey) {
              return entry;
            }

            return {
              ...entry,
              file: null,
              state: "uploaded" as const,
              meta: {
                file_name: result.file_name ?? entry.meta.file_name ?? file.name,
                file_url: result.file_url,
                status: result.status,
                uploaded_at: result.uploaded_at ?? new Date().toISOString(),
                uploaded_by: result.uploaded_by ?? entry.meta.uploaded_by ?? "Você",
              },
            };
          });

          syncExternalFilesField(next);
          return next;
        });
      } catch (error) {
        if (import.meta.env.DEV) {
          // eslint-disable-next-line no-console
          console.error("project file upload failed", error);
        }

        const { title, description } = parseApiError(error, {
          fallbackMessage: `Erro ao enviar ${file.name}. Tente novamente.`,
        });

        toast.error(title, description ? { description } : undefined);

        setReferenceFiles((prev) => {
          const next = prev.map((entry) =>
            entry.key === entryKey
              ? {
                  ...entry,
                  state: "error" as const,
                }
              : entry
          );

          syncExternalFilesField(next);
          return next;
        });
      }
    },
    [syncExternalFilesField]
  );

  const resetDialogState = useCallback(
    (options?: { shouldClearDraft?: boolean }) => {
      autosaveEnabledRef.current = false;
      if (saveTimerRef.current) {
        window.clearTimeout(saveTimerRef.current);
        saveTimerRef.current = null;
      }

      const freshDefaults = getDefaultProjectValues();
      defaultValuesRef.current = freshDefaults;
      form.reset(freshDefaults);
      setReferenceFiles([]);
      syncExternalFilesField([], { shouldDirty: false });
      if (options?.shouldClearDraft ?? true) {
        clearDraft();
      }
    },
    [clearDraft, form, syncExternalFilesField]
  );

  const closeWithoutPrompt = useCallback(() => {
    suppressOnOpenChangeRef.current = true;
    closeDialog();
    setTimeout(() => {
      suppressOnOpenChangeRef.current = false;
    }, 0);
  }, [closeDialog]);

  const performClearAndClose = useCallback(
    (options?: { shouldClearDraft?: boolean }) => {
      setConfirmCloseOpen(false);
      resetDialogState({
        shouldClearDraft:
          options?.shouldClearDraft ?? (mode === "create"),
      });
      closeWithoutPrompt();
    },
    [closeWithoutPrompt, mode, resetDialogState]
  );

  const performKeepAndClose = useCallback(() => {
    setConfirmCloseOpen(false);
    closeWithoutPrompt();
  }, [closeWithoutPrompt]);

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
            "Ajuste as configurações de generatividade e idioma para personalizar a geração dos artefatos, conforme a necessidade do seu projeto.",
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

  const hasAnyData = useCallback(() => {
    const values = form.getValues();

    return Boolean(
      values.category?.type ||
        values.basic_info?.name?.trim() ||
        values.basic_info?.description?.trim() ||
        values.context?.prototype_link?.trim() ||
        values.context?.external_files?.length ||
        referenceFiles.length ||
        values.context?.allow_external_sources !== true ||
        values.settings?.creation_style?.exploratory ||
        !values.settings?.creation_style?.concise ||
        (values.settings?.language && values.settings.language !== "Português")
    );
  }, [form, referenceFiles]);

  const { mutateAsync: persistProject, isPending } = useMutation({
    mutationFn: async (payload: CreateProjectPayload) => {
      if (mode === "edit" && editingProject) {
        const result = await updateProject(editingProject.id, payload);
        return result;
      }

      const endpointCandidates = ["/projects", "/project"] as const;
      let lastNotFoundError: unknown;

      for (const endpoint of endpointCandidates) {
        const controller = new AbortController();
        requestAbortRef.current = controller;
        try {
          const { data } = await httpClient.post<CreateProjectResponse>(
            endpoint,
            payload,
            {
              signal: controller.signal,
            }
          );

          return data;
        } catch (error) {
          if (isAxiosError(error) && error.response?.status === 404) {
            lastNotFoundError = error;
            continue;
          }

          throw error;
        } finally {
          if (requestAbortRef.current === controller) {
            requestAbortRef.current = null;
          }
        }
      }

      if (lastNotFoundError) {
        throw lastNotFoundError;
      }

      throw new Error("Project creation endpoint is unavailable.");
    },
    onSuccess: () => {
      const isEditMode = mode === "edit" && Boolean(editingProject);
      toast.success(
        isEditMode ? "Projeto atualizado com sucesso." : "Projeto criado com sucesso."
      );
      queryClient.invalidateQueries({ queryKey: ["projects"] });
      if (isEditMode && editingProject) {
        queryClient.invalidateQueries({
          queryKey: ["project", editingProject.id],
        });
        queryClient.invalidateQueries({
          queryKey: ["project-personas", editingProject.id],
        });
      }
      performClearAndClose({ shouldClearDraft: mode === "create" });
    },
    onError: (error) => {
      const isEditMode = mode === "edit";
      const fallbackMessage = isEditMode
        ? "Erro ao atualizar projeto."
        : "Erro ao criar projeto.";
      const unexpectedMessage = `${fallbackMessage} Tente novamente.`;
      const { title, description } = parseApiError(error, {
        fallbackMessage,
        unexpectedMessage,
      });

      if (import.meta.env.DEV) {
        console.error("Project mutation failed", error);
      }

      toast.error(title, description ? { description } : undefined);
    },
    onSettled: () => {
      requestAbortRef.current = null;
    },
  });

  const requestClose = useCallback(() => {
    if (isPending) {
      return;
    }

    if (!hasAnyData()) {
      performClearAndClose();
      return;
    }

    setConfirmCloseOpen(true);
  }, [hasAnyData, isPending, performClearAndClose]);

  const safeStepIndex = Math.min(
    Math.max(currentStepIndex, 0),
    steps.length - 1
  );

  const currentStep = steps[safeStepIndex];
  const StepComponent = currentStep.Component;
  const isLastStep = safeStepIndex === steps.length - 1;
  const isFirstStep = safeStepIndex === 0;
  const progress = ((safeStepIndex + 1) / steps.length) * 100;

  useEffect(() => {
    if (isOpen && stepHeadingRef.current) {
      stepHeadingRef.current.focus();
    }
  }, [isOpen, safeStepIndex]);

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    autosaveEnabledRef.current = mode === "create";

    let nextValues = getDefaultProjectValues();
    let initialEntries: ProjectReferenceFileEntry[] = [];

    if (mode === "edit" && editingProject) {
      nextValues = mapProjectToFormValues(editingProject);
      initialEntries =
        nextValues.context.external_files?.map((meta) => ({
          key: createReferenceKey(),
          file: null,
          meta,
          state: "uploaded" as const,
        })) ?? [];
    } else {
      try {
        const raw = localStorage.getItem(PROJECT_DRAFT_STORAGE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw) as Partial<CreateProjectFormData>;

          nextValues = {
            ...nextValues,
            ...parsed,
            category: {
              ...nextValues.category,
              ...(parsed.category ?? {}),
            },
            basic_info: {
              ...nextValues.basic_info,
              ...(parsed.basic_info ?? {}),
            },
            context: {
              ...nextValues.context,
              ...(parsed.context ?? {}),
            },
            settings: {
              ...nextValues.settings,
              ...(parsed.settings ?? {}),
              creation_style: {
                ...nextValues.settings.creation_style,
                ...(parsed.settings?.creation_style ?? {}),
              },
            },
          };
        }
      } catch {}

      initialEntries =
        (nextValues.context.external_files ?? [])
          .filter((file): file is ProjectExternalFile => Boolean(file))
          .map((meta) => ({
            key: createReferenceKey(),
            file: null,
            meta,
            state: "uploaded" as const,
          }));
    }

    defaultValuesRef.current = nextValues;
    form.reset(nextValues);

    if (initialEntries.length > 0) {
      setReferenceFiles(initialEntries);
      syncExternalFilesField(initialEntries, { shouldDirty: false });
    } else {
      setReferenceFiles([]);
      syncExternalFilesField([], { shouldDirty: false });
    }

    let subscription: ReturnType<typeof form.watch> | null = null;

    if (mode === "create") {
      subscription = form.watch((values) => {
        if (!autosaveEnabledRef.current) {
          return;
        }

        if (saveTimerRef.current) {
          window.clearTimeout(saveTimerRef.current);
        }

        saveTimerRef.current = window.setTimeout(() => {
          try {
            const serializable: Partial<CreateProjectFormData> = {
              ...(values.category?.type
                ? { category: { type: values.category.type } }
                : {}),
              basic_info: {
                name: values.basic_info?.name ?? "",
                description: values.basic_info?.description ?? "",
              },
              context: {
                external_files:
                  values.context?.external_files?.filter(
                    (file): file is ProjectExternalFile => Boolean(file)
                  ) ?? [],
                prototype_link: values.context?.prototype_link ?? "",
                allow_external_sources:
                  values.context?.allow_external_sources ?? true,
              },
              settings: {
                creation_style: {
                  concise: values.settings?.creation_style?.concise ?? true,
                  exploratory:
                    values.settings?.creation_style?.exploratory ?? false,
                },
                language: values.settings?.language ?? "Português",
              },
            };

            localStorage.setItem(
              PROJECT_DRAFT_STORAGE_KEY,
              JSON.stringify(serializable)
            );
          } catch {}
        }, SAVE_DEBOUNCE_MS);
      });
    }

    return () => {
      subscription?.unsubscribe();
      if (saveTimerRef.current) {
        window.clearTimeout(saveTimerRef.current);
        saveTimerRef.current = null;
      }
    };
  }, [editingProject, form, isOpen, mode, syncExternalFilesField]);

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const handleBeforeUnload = (event: BeforeUnloadEvent) => {
      if (hasAnyData()) {
        event.preventDefault();
        event.returnValue = "";
      }
    };

    window.addEventListener("beforeunload", handleBeforeUnload);

    return () => {
      window.removeEventListener("beforeunload", handleBeforeUnload);
    };
  }, [hasAnyData, isOpen]);

  const submitForm = useMemo(
    () =>
      form.handleSubmit(async (formData) => {
        try {
      await persistProject({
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
              allow_external_sources:
                formData.context.allow_external_sources,
            },
            settings: formData.settings,
          });
        } catch (error) {
          // Errors are handled by the mutation callbacks.
          if (import.meta.env.DEV) {
            // eslint-disable-next-line no-console
            console.debug("createProject mutation failed", error);
          }
        }
      }),
    [form, persistProject]
  );

  const handleExplicitSubmit = useCallback(() => {
    if (isPending) {
      return;
    }

    void submitForm();
  }, [isPending, submitForm]);

  const handleContinue = useCallback(async () => {
    if (isPending) {
      return;
    }

    const fields = stepFields[safeStepIndex] ?? [];
    const isValid = await form.trigger(fields as any, { shouldFocus: true });

    if (isValid) {
      handleNextStep();
    }
  }, [form, handleNextStep, isPending, safeStepIndex, stepFields]);

  const handleDialogKeyDown = useCallback(
    async (event: KeyboardEvent<HTMLDivElement>) => {
      if (event.key !== "Enter") {
        return;
      }

      const target = event.target as HTMLElement | null;
      if (!target || target.tagName.toLowerCase() === "textarea") {
        return;
      }

      event.preventDefault();

      if (isLastStep || isPending) {
        return;
      }

      await handleContinue();
    },
    [handleContinue, isLastStep, isPending]
  );

  const firstStepError = (() => {
    const errors = form.formState.errors as Record<string, any>;
    const fields = stepFields[safeStepIndex] ?? [];

    for (const field of fields) {
      const segments = field.split(".");
      let node: any = errors;
      for (const segment of segments) {
        node = node?.[segment];
      }
      const message = node?.message as string | undefined;
      if (message) {
        return message;
      }
    }

    return undefined;
  })();

  return (
    <>
      <form
        onSubmit={(event) => {
          event.preventDefault();
        }}
        id="create-project-form"
        aria-busy={isPending ? "true" : "false"}
        noValidate
      >
        <Dialog
          open={isOpen}
          onOpenChange={(open) => {
            if (!open) {
              if (suppressOnOpenChangeRef.current) {
                return;
              }
              if (isPending && requestAbortRef.current) {
                requestAbortRef.current.abort();
              }
              requestClose();
            }
          }}
        >
          <DialogContent
            className="p-0 border-0 bg-transparent max-h-[92svh] md:max-h-[92dvh] overflow-auto overscroll-contain [-webkit-overflow-scrolling:touch] [&_button.absolute.right-4.top-4]:hidden"
            aria-labelledby={titleId}
            aria-describedby={descId}
          >
            <div
              className="
                rounded-[12px] p-[1px] overflow-hidden w-full mx-auto
                bg-[linear-gradient(90deg,_#9124FF_4.27%,_#FF6682_63.34%,_#F2E461_113.12%)]
                max-w-[min(560px,calc(100vw-32px))]
                sm:max-w-[min(640px,calc(100vw-40px))]
                md:max-w-[min(720px,calc(100vw-64px))]
                lg:max-w-[min(840px,calc(100vw-96px))]
                xl:max-w-[min(960px,calc(100vw-128px))]
              "
            >
              <div
                className="persona-modal box-border flex flex-col items-start w-full px-[22px] pt-[42px] pb-[12px] gap-[20px] rounded-[11px] bg-[var(--basic-ffffff,#FFF)]"
                onKeyDown={handleDialogKeyDown}
              >
                <DialogHeader className="w-full">
                  <DialogTitle
                    id={titleId}
                    ref={stepHeadingRef}
                    tabIndex={-1}
                    className="typo-h6 text-[var(--dark-charcoal)] focus:outline-none"
                  >
                    {currentStep.title}
                  </DialogTitle>
                  <DialogDescription
                    id={descId}
                    className="typo-subtitle-2 text-[var(--dark-charcoal)]"
                  >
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
                          const uploadsToStart: Array<{ key: string; file: File }> = [];

                          setReferenceFiles((prev) => {
                            const entriesMap = new Map<string, ProjectReferenceFileEntry>();

                            prev.forEach((entry) => {
                              const dedupeKey = entry.meta.file_name || entry.key;
                              entriesMap.set(dedupeKey, entry);
                            });

                            files.forEach((file) => {
                              const dedupeKey = file.name;
                              const existing = entriesMap.get(dedupeKey);

                              if (existing && existing.state !== "error") {
                                return;
                              }

                              if (existing?.state === "error") {
                                entriesMap.delete(dedupeKey);
                              }

                              const entryKey = createReferenceKey();
                              const uploadedAt = new Date().toISOString();

                              const nextEntry: ProjectReferenceFileEntry = {
                                key: entryKey,
                                file,
                                state: "uploading",
                                meta: {
                                  file_name: file.name,
                                  file_url: "",
                                  status: "uploading",
                                  uploaded_at: uploadedAt,
                                  uploaded_by: "Você",
                                },
                              };

                              entriesMap.set(dedupeKey, nextEntry);
                              uploadsToStart.push({ key: entryKey, file });
                            });

                            const nextEntries = Array.from(entriesMap.values());
                            syncExternalFilesField(nextEntries);
                            return nextEntries;
                          });

                          uploadsToStart.forEach(({ key, file }) => {
                            void handleReferenceFileUpload(key, file);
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

                <div className="flex w-full items-center justify-between gap-3 mt-6 max-[480px]:flex-col">
                  {isFirstStep ? (
                    <Button
                      unstyled
                      type="button"
                      className="btn btn--round btn--md btn--white btn--hover-teal-border w-auto max-[480px]:w-full"
                      aria-label="Cancelar"
                      disabled={isPending}
                      onClick={requestClose}
                    >
                      Cancelar
                    </Button>
                  ) : (
                    <div className="flex flex-row items-center gap-3 w-auto max-[480px]:w-full">
                      <Button
                        unstyled
                        type="button"
                        aria-label="Voltar"
                        onClick={handlePrevStep}
                        className="btn btn--icon-only btn--white btn--hover-teal-border"
                        disabled={isPending}
                      >
                        <IcoArrowLeftVariant
                          size={20}
                          color="currentColor"
                          aria-hidden="true"
                        />
                      </Button>

                      <Button
                        unstyled
                        type="button"
                        className="btn btn--round btn--md btn--white btn--hover-teal-border w-auto max-[480px]:flex-1"
                        aria-label="Cancelar"
                        disabled={isPending}
                        onClick={requestClose}
                      >
                        Cancelar
                      </Button>
                    </div>
                  )}

                  {isLastStep ? (
                    <Button
                      unstyled
                      type="button"
                      form="create-project-form"
                      className="btn btn--round btn--md btn--degrade w-auto max-[480px]:w-full"
                      aria-label="Criar Projeto"
                      disabled={isPending}
                      onClick={handleExplicitSubmit}
                    >
                      {isPending ? "Criando…" : "Criar Projeto"}
                    </Button>
                  ) : (
                    <Button
                      unstyled
                      type="button"
                      className="btn btn--round btn--md btn--degrade w-auto max-[480px]:w-full"
                      onClick={handleContinue}
                      aria-label="Continuar"
                      disabled={isPending}
                    >
                      Continuar
                    </Button>
                  )}
                </div>

                <Progress
                  className="w-full"
                  value={progress}
                  segments={steps.length}
                  size="md"
                  color="teal"
                />
                <span className="sr-only" role="status" aria-live="polite">
                  Etapa {safeStepIndex + 1} de {steps.length}
                </span>
                {firstStepError && (
                  <span className="sr-only" aria-live="polite">
                    {firstStepError}
                  </span>
                )}
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </form>

      <ConfirmExitDialog
        open={confirmCloseOpen}
        onOpenChange={setConfirmCloseOpen}
        onPrimary={performKeepAndClose}
        onSecondary={performClearAndClose}
      />
    </>
  );
}
