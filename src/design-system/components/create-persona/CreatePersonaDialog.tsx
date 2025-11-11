import React, {
  useEffect,
  useMemo,
  useRef,
  useId,
  useCallback,
  useState,
  KeyboardEvent,
} from "react";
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
import { Progress } from "@/design-system/atoms/progress";
import IcoArrowLeftVariant from "@/design-system/icons/IcoArrowLeftVariant";
import { useMultiStepDialog } from "@/contexts/MultiStepDialogContext";
import { useMutation } from "@tanstack/react-query";
import { httpClient } from "@/services/httpClient";
import { useFilesContext } from "@/contexts/FileContext";
import { useNavigate } from "react-router-dom";
import { LoadingOverlay } from "@/design-system/atoms/loadingOverlay";
import { z } from "zod";
import { toast } from "sonner";
import { parseApiError } from "@/lib/parse-api-error";

//Close modal
import { ConfirmExitDialog } from "@/design-system/components/modals/ConfirmExitDialog";

// Steps
import { CreatePersonaSchema } from "./CreatePersonaSteps/CreatePersonaSchema";
import { PersonaDataStep } from "./CreatePersonaSteps/PersonaDataStep";
import { PersonaBehaviorStep } from "./CreatePersonaSteps/PersonaBehaviorStep";
import { PersonaMotivationStep } from "./CreatePersonaSteps/PersonaMotivationStep";
import { PersonaFrustrationStep } from "./CreatePersonaSteps/PersonaFrustrationStep";
import { PersonaObjectiveStep } from "./CreatePersonaSteps/PersonaObjectiveStep";

type CreatePersonaForm = z.infer<typeof CreatePersonaSchema>;

interface PersonaResponse {
  id: string;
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

const DRAFT_KEY = "uxg.createPersonaDialog.draft.v1";
const SAVE_DEBOUNCE_MS = 300;

export function CreatePersonaDialog() {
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

  const form = useForm<CreatePersonaForm>({
    resolver: zodResolver(CreatePersonaSchema),
    mode: "onTouched",
    reValidateMode: "onChange",
  });

  // A11y
  const titleId = useId();
  const descId = useId();
  const stepHeadingRef = useRef<HTMLHeadingElement | null>(null);

  // Autosave
  const saveTimerRef = useRef<number | null>(null);
  const autosaveEnabledRef = useRef(true);

  // Confirmação de fechar (manter/limpar)
  const [confirmCloseOpen, setConfirmCloseOpen] = useState(false);
  const suppressOnOpenChangeRef = useRef(false);

  // Campos por etapa
  const stepFields: readonly (keyof CreatePersonaForm)[][] = useMemo(
    () => [
      ["name", "age", "gender", "occupation"],
      ["behavior"],
      ["motivation"],
      ["frustration"],
      ["objective"],
    ],
    []
  );

  // Etapas (UI preservada)
  const steps = useMemo(
    () =>
      [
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
      ] as const,
    []
  );

  // Clamp defensivo
  const safeStepIndex =
    currentStepIndex < 0
      ? 0
      : currentStepIndex >= steps.length
      ? steps.length - 1
      : currentStepIndex;

  // Carregar rascunho ao abrir (ou resetar se não houver)
  useEffect(() => {
    if (!isOpen) return;

    autosaveEnabledRef.current = true;

    try {
      const raw = localStorage.getItem(DRAFT_KEY);
      if (raw) {
        const draft = JSON.parse(raw) as Partial<CreatePersonaForm>;
        form.reset({ ...draft });
      } else {
        form.reset({});
      }
    } catch {}

    const sub = form.watch((v) => {
      if (!autosaveEnabledRef.current) return;
      if (saveTimerRef.current) window.clearTimeout(saveTimerRef.current);
      saveTimerRef.current = window.setTimeout(() => {
        try {
          const serializable: Partial<CreatePersonaForm> = {
            name: v.name,
            age: v.age,
            gender: v.gender,
            occupation: v.occupation,
            behavior: v.behavior,
            motivation: v.motivation,
            frustration: v.frustration,
            objective: v.objective,
          };
          localStorage.setItem(DRAFT_KEY, JSON.stringify(serializable));
        } catch {}
      }, SAVE_DEBOUNCE_MS);
    });

    return () => {
      sub.unsubscribe();
      if (saveTimerRef.current) window.clearTimeout(saveTimerRef.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen]);

  // beforeunload enquanto aberto
  useEffect(() => {
    function beforeUnload(e: BeforeUnloadEvent) {
      if (hasAnyData()) {
        e.preventDefault();
        e.returnValue = "";
      }
    }
    if (isOpen) window.addEventListener("beforeunload", beforeUnload);
    return () => window.removeEventListener("beforeunload", beforeUnload);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen]);

  // Foco no título ao trocar de etapa
  useEffect(() => {
    if (isOpen && stepHeadingRef.current) stepHeadingRef.current.focus();
  }, [isOpen, safeStepIndex]);

  const hasAnyData = useCallback((): boolean => {
    const v = form.getValues();
    return Boolean(
      v.name ||
        v.age ||
        v.gender ||
        v.occupation ||
        v.behavior ||
        v.motivation ||
        v.frustration ||
        v.objective ||
        (files && files.length > 0)
    );
  }, [form, files]);

  // Ações de fechar
  const performKeepAndClose = useCallback(() => {
    setConfirmCloseOpen(false);
    suppressOnOpenChangeRef.current = true;
    closeDialog();
    setTimeout(() => (suppressOnOpenChangeRef.current = false), 0);
  }, [closeDialog]);

  const performClearAndClose = useCallback(() => {
    // bloquear autosave e limpar debounce
    autosaveEnabledRef.current = false;
    if (saveTimerRef.current) {
      window.clearTimeout(saveTimerRef.current);
      saveTimerRef.current = null;
    }
    try {
      localStorage.removeItem(DRAFT_KEY);
    } catch {}

    form.reset({});
    setConfirmCloseOpen(false);

    suppressOnOpenChangeRef.current = true;
    closeDialog();
    setTimeout(() => (suppressOnOpenChangeRef.current = false), 0);
  }, [closeDialog, form]);

  const requestClose = useCallback(() => {
    if (!hasAnyData()) {
      performClearAndClose();
      return;
    }
    setConfirmCloseOpen(true);
  }, [hasAnyData, performClearAndClose]);

  // Cancelamento do request em unmount
  const requestAbortRef = useRef<AbortController | null>(null);
  useEffect(() => {
    return () => {
      if (requestAbortRef.current) requestAbortRef.current.abort();
    };
  }, []);

  const { mutateAsync: createPersona, isPending } = useMutation({
    mutationFn: async (
      params: CreatePersonaParams
    ): Promise<PersonaResponse> => {
      requestAbortRef.current = new AbortController();
      const fd = new FormData();
      fd.append("name", params.name);
      fd.append("age", String(params.age));
      fd.append("gender", params.gender);
      fd.append("occupation", params.occupation);
      fd.append("behavior", params.behavior);
      fd.append("motivation", params.motivation);
      fd.append("frustration", params.frustration);
      fd.append("objective", params.objective);
      params.files.forEach((file) => fd.append("files", file));
      fd.append("projectId", params.projectId);
      fd.append("project_id", params.projectId);

      const { data } = await httpClient.post("/persona", fd, {
        headers: { "Content-Type": "multipart/form-data" },
        signal: requestAbortRef.current.signal,
        params: { projectId: params.projectId },
      });
      return data;
    },
    onSuccess: (data) => {
      try {
        localStorage.removeItem(DRAFT_KEY);
      } catch {}
      toast.success("Persona criada com sucesso.");
      navigate(`/persona/${data.id}`, { replace: true });
    },
    onError: (error) => {
      console.error("Failed to create persona.", error);
      const { title, description } = parseApiError(error, {
        fallbackMessage: "Erro ao criar persona.",
        unexpectedMessage: "Erro ao criar persona. Tente novamente.",
      });

      toast.error(title, description ? { description } : undefined);
    },
    onSettled: () => {
      requestAbortRef.current = null;
    },
  });

  const handleSubmit = form.handleSubmit(async (formData) => {
    const dialogProjectId = projectId?.trim();
    if (!dialogProjectId) {
      toast.error("Selecione um projeto para criar a persona.");
      return;
    }

    // Fechar sem confirmação (ação afirmativa)
    suppressOnOpenChangeRef.current = true;
    closeDialog();
    setTimeout(() => (suppressOnOpenChangeRef.current = false), 0);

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

  const handleContinue = useCallback(async () => {
    const fields = stepFields[safeStepIndex] ?? [];
    const valid = await form.trigger(fields as any, { shouldFocus: true });
    if (valid) handleNextStep();
  }, [form, handleNextStep, safeStepIndex, stepFields]);

  // Enter para continuar (exceto textarea)
  const onKeyDown = useCallback(
    async (e: KeyboardEvent<HTMLDivElement>) => {
      if (e.key !== "Enter") return;
      const target = e.target as HTMLElement | null;
      if (!target) return;
      if (target.tagName.toLowerCase() === "textarea") return;
      if (!isPending && !(safeStepIndex === steps.length - 1)) {
        e.preventDefault();
        await handleContinue();
      }
    },
    [handleContinue, isPending, safeStepIndex, steps.length]
  );

  const isLastStep = safeStepIndex === steps.length - 1;
  const isFirstStep = safeStepIndex === 0;
  const progress = ((safeStepIndex + 1) / steps.length) * 100;
  const CurrentComponent = steps[safeStepIndex].Component;

  // Primeira mensagem de erro do step (A11y)
  const firstStepError = (() => {
    const errors = form.formState.errors as Record<string, any>;
    const fields = stepFields[safeStepIndex] ?? [];
    for (const f of fields) {
      const msg = errors?.[f]?.message as string | undefined;
      if (msg) return msg;
    }
    return undefined;
  })();

  return (
    <>
      <form
        onSubmit={handleSubmit}
        id="create-persona-form"
        aria-busy={isPending ? "true" : "false"}
        noValidate
      >
        <Dialog
          open={isOpen}
          onOpenChange={(open) => {
            if (!open) {
              if (suppressOnOpenChangeRef.current) {
                // fechamento programático: não interceptar
                return;
              }
              if (isPending && requestAbortRef.current) {
                requestAbortRef.current.abort();
              }
              requestClose();
            }
          }}
        >
          {/* mantém UI do protótipo e esconde o 'X' padrão via seletor */}
          <DialogContent
            className="p-0 border-0 bg-transparent max-h-[92svh] md:max-h-[92dvh] overflow-auto overscroll-contain [-webkit-overflow-scrolling:touch] [&_button.absolute.right-4.top-4]:hidden"
            aria-labelledby={titleId}
            aria-describedby={descId}
          >
            {/* casca do degradê com clipping + largura responsiva (maior no web) */}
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
                className="persona-modal box-border flex flex-col items-start
                           w-full
                           px-[22px] pt-[42px] pb-[12px] gap-[20px]
                           rounded-[11px] bg-[var(--basic-ffffff,#FFF)]"
                onKeyDown={onKeyDown}
              >
                <DialogHeader className="w-full">
                  <DialogTitle
                    id={titleId}
                    ref={stepHeadingRef}
                    tabIndex={-1}
                    className="typo-h6 text-[var(--dark-charcoal)] focus:outline-none"
                  >
                    {steps[safeStepIndex].title}
                  </DialogTitle>
                  <DialogDescription
                    id={descId}
                    className="typo-subtitle-2 text-[var(--dark-charcoal)]"
                  >
                    {steps[safeStepIndex].subtitle}
                  </DialogDescription>
                </DialogHeader>

                {/* conteúdo normal (sem wrapper rolável interno) */}
                <FormProvider {...form}>
                  <div className="w-full">
                    <CurrentComponent />
                  </div>
                </FormProvider>

                {/* ações responsivas (empilham apenas no mobile) */}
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
                      type="submit"
                      form="create-persona-form"
                      className="btn btn--round btn--md btn--degrade w-auto max-[480px]:w-full"
                      aria-label="Criar Persona"
                      disabled={isPending}
                    >
                      {isPending ? "Criando…" : "Criar Persona"}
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
        onPrimary={performKeepAndClose} // Continuar depois (salva rascunho e fecha)
        onSecondary={performClearAndClose} // Sair sem salvar (limpa e fecha)
      />

      {isPending && (
        <LoadingOverlay text="Criando sua persona, por favor aguarde..." />
      )}
    </>
  );
}
