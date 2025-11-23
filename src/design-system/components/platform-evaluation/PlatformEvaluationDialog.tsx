import { type ReactNode, useCallback, useEffect, useMemo, useState } from "react";
import { Controller, FormProvider, type FieldPath, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useMutation } from "@tanstack/react-query";
import { toast } from "sonner";

import { Dialog, DialogContent } from "@/design-system/atoms/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/design-system/atoms/select";
import { Textarea } from "@/design-system/atoms/textarea";
import { Button } from "@/design-system/atoms/button";
import { Progress } from "@/design-system/atoms/progress";
import { useAuth } from "@/contexts/AuthContext";
import { type CurrentUserResponse } from "@/services/user";
import { usePlatformEvaluationDialog } from "@/contexts/PlatformEvaluationDialogContext";
import { submitJourneyEvaluation } from "@/services/journey-evaluations";
import { parseApiError } from "@/lib/parse-api-error";

const scaleQuestions = [
  {
    construct: "QJ",
    item_code: "QJ1",
    question_key: "QJ1_estagios",
    question_label: "Os estágios da jornada fazem sentido para o contexto deste produto.",
  },
  {
    construct: "QJ",
    item_code: "QJ2",
    question_key: "QJ2_acoes_pensamentos",
    question_label: "As ações e pensamentos do usuário em cada etapa parecem plausíveis.",
  },
  {
    construct: "QJ",
    item_code: "QJ3",
    question_key: "QJ3_pontos_dor",
    question_label: "Os pontos de dor identificados são relevantes.",
  },
  {
    construct: "QJ",
    item_code: "QJ4",
    question_key: "QJ4_detalhamento",
    question_label:
      "A jornada tem um nível de detalhamento adequado para discutir com um time de produto.",
  },
  {
    construct: "QJ",
    item_code: "QJ5",
    question_key: "QJ5_ponto_partida",
    question_label: "Esta jornada seria um bom ponto de partida para um projeto real.",
  },
  {
    construct: "PU",
    item_code: "PU1",
    question_key: "PU1_rapidez",
    question_label: "A ferramenta me ajudou a criar a jornada mais rápido do que eu criaria sozinha.",
  },
  {
    construct: "PU",
    item_code: "PU2",
    question_key: "PU2_novos_pontos",
    question_label:
      "A ferramenta me ajudou a lembrar ou considerar pontos que talvez eu não pensasse sozinha.",
  },
  {
    construct: "PU",
    item_code: "PU3",
    question_key: "PU3_utilidade_geral",
    question_label: "No geral, a ferramenta é útil para apoiar a criação de mapas de jornada do usuário.",
  },
  {
    construct: "PEOU",
    item_code: "PEOU1",
    question_key: "PEOU1_aprendizado",
    question_label: "Foi fácil entender como usar a ferramenta.",
  },
  {
    construct: "PEOU",
    item_code: "PEOU2",
    question_key: "PEOU2_conforto",
    question_label: "Eu me senti à vontade interagindo com a ferramenta.",
  },
  {
    construct: "PEOU",
    item_code: "PEOU3",
    question_key: "PEOU3_esforco",
    question_label: "Não precisei de muito esforço para chegar em um resultado aceitável.",
  },
  {
    construct: "BI",
    item_code: "BI1",
    question_key: "BI1_uso_futuro",
    question_label: "Eu usaria esta ferramenta em um projeto real de UX.",
  },
  {
    construct: "BI",
    item_code: "BI2",
    question_key: "BI2_recomendacao",
    question_label: "Eu recomendaria esta ferramenta para colegas de UX ou produto.",
  },
  {
    construct: "BI",
    item_code: "BI3",
    question_key: "BI3_reuso",
    question_label:
      "Eu voltaria a usar esta ferramenta em outras jornadas, se ela estivesse disponível no meu dia a dia.",
  },
] as const;

type ScaleQuestion = (typeof scaleQuestions)[number];

const openQuestions = [
  {
    question_key: "AB1_gostou_mais",
    question_label:
      "O que você mais gostou na experiência de usar a ferramenta para criar a jornada?",
  },
  {
    question_key: "AB2_gostou_menos",
    question_label:
      "O que você menos gostou ou mudaria na ferramenta ou no resultado da jornada?",
  },
  {
    question_key: "AB3_melhoria_desejada",
    question_label:
      "Se você pudesse pedir uma melhoria específica para deixar a ferramenta mais útil no seu dia a dia, qual seria?",
  },
] as const;

const participantProfileSchema = z.object({
  area_atuacao: z.string().optional(),
  tempo_experiencia: z.string().optional(),
  frequencia_jornadas: z
    .string({ required_error: "Conte com que frequência cria jornadas." })
    .min(1, "Conte com que frequência cria jornadas."),
  tempo_tarefa: z
    .string({ required_error: "Informe quanto tempo levou na tarefa." })
    .min(1, "Informe quanto tempo levou na tarefa."),
  num_interacoes: z
    .string({ required_error: "Informe quantas interações fez." })
    .min(1, "Informe quantas interações fez."),
  session_hash: z.string().optional(),
  locale: z.string().optional(),
  canal: z.string().optional(),
  coorte: z.string().optional(),
});

const scaleAnswerSchema = z.object(
  Object.fromEntries(
    scaleQuestions.map((question) => [
      question.question_key,
      z
        .number({ required_error: "Selecione uma nota." })
        .min(1, "Selecione uma nota.")
        .max(5, "Selecione uma nota."),
    ])
  )
);

const openAnswerSchema = z.object(
  Object.fromEntries(
    openQuestions.map((question) => [
      question.question_key,
      z
        .string({ required_error: "Compartilhe sua resposta." })
        .min(3, "Compartilhe sua resposta."),
    ])
  )
);

const evaluationSchema = z.object({
  participant_profile: participantProfileSchema,
  scale_answers: scaleAnswerSchema,
  open_answers: openAnswerSchema,
});

type EvaluationFormData = z.infer<typeof evaluationSchema>;

type StepDefinition = {
  id: string;
  title: string;
  subtitle: string;
  fields: FieldPath<EvaluationFormData>[];
  render: () => ReactNode;
};

const likertLabels = [
  "Discordo totalmente",
  "Discordo parcialmente",
  "Neutro",
  "Concordo",
  "Concordo totalmente",
];

function chunkScaleQuestions(size: number): ScaleQuestion[][] {
  const chunks: ScaleQuestion[][] = [];
  for (let i = 0; i < scaleQuestions.length; i += size) {
    const chunk = scaleQuestions.slice(i, i + size);
    chunks.push([...chunk]);
  }
  return chunks;
}

function generateSessionId() {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
    return crypto.randomUUID();
  }

  return `sessao-${Math.random().toString(36).slice(2, 10)}`;
}

function resolveUserId(user: CurrentUserResponse | null) {
  if (!user) return null;

  const idCandidates = [
    user.id,
    (user as { user_id?: string }).user_id,
    (user as { userId?: string }).userId,
    (user as { user?: { id?: string } }).user?.id,
  ];

  return idCandidates.find((candidate) => candidate && candidate.length > 0) ?? null;
}

export function PlatformEvaluationDialog() {
  const { user } = useAuth();
  const { isOpen, closeDialog } = usePlatformEvaluationDialog();
  const [currentStepIndex, setCurrentStepIndex] = useState(0);

  const buildDefaultValues = useCallback((): EvaluationFormData => ({
    participant_profile: {
      area_atuacao: "",
      tempo_experiencia: "",
      frequencia_jornadas: "",
      tempo_tarefa: "",
      num_interacoes: "",
      session_hash: generateSessionId(),
      locale: "pt-BR",
      canal: "web",
      coorte: "beta",
    },
    scale_answers: scaleQuestions.reduce(
      (acc, question) => ({ ...acc, [question.question_key]: 5 }),
      {} as Record<(typeof scaleQuestions)[number]["question_key"], number>
    ),
    open_answers: openQuestions.reduce(
      (acc, question) => ({ ...acc, [question.question_key]: "" }),
      {} as Record<(typeof openQuestions)[number]["question_key"], string>
    ),
  }), []);

  const defaultValues = useMemo(() => buildDefaultValues(), [buildDefaultValues]);

  const form = useForm<EvaluationFormData>({
    resolver: zodResolver(evaluationSchema),
    defaultValues,
    mode: "onSubmit",
  });

  useEffect(() => {
    if (!isOpen) {
      setCurrentStepIndex(0);
      form.reset(buildDefaultValues());
    }
  }, [isOpen, form, buildDefaultValues]);

  const { mutateAsync: sendEvaluation, isPending } = useMutation({
    mutationFn: submitJourneyEvaluation,
    onSuccess: () => {
      toast.success("Avaliação enviada com sucesso! Muito obrigada.");
      const nextDefaults = buildDefaultValues();
      form.reset(nextDefaults);
      setCurrentStepIndex(0);
      closeDialog();
    },
    onError: (error) => {
      console.error("Erro ao enviar avaliação", error);
      const { title, description } = parseApiError(error, {
        fallbackMessage: "Não foi possível enviar a avaliação.",
        unexpectedMessage: "Tivemos um problema ao salvar a avaliação.",
      });

      toast.error(title, description ? { description } : undefined);
    },
  });

  const scaleQuestionChunks = useMemo(() => chunkScaleQuestions(4), []);

  const steps = useMemo<StepDefinition[]>(
    () => [
      {
        id: "intro",
        title: "Programa Beta",
        subtitle: "Avaliação da plataforma",
        fields: [],
        render: () => (
          <div className="flex flex-col gap-3 text-[var(--dark-charcoal)]">
            <p className="typo-h6 leading-tight text-[var(--dark-charcoal)]">Avaliação da plataforma</p>
            <p className="text-[15px] leading-relaxed text-[var(--independence)]">
              Queremos melhorar continuamente a criação de jornadas e personas. Responda a avaliação inspirada nas telas de
              criação para ajustar a experiência às suas necessidades.
            </p>
            <div className="rounded-[12px] border border-[var(--light-silver)] bg-[var(--ghost-white)] px-4 py-3 text-[var(--dark-charcoal)]">
              <p className="font-semibold uppercase tracking-[0.08em] text-xs text-[var(--independence)]">Programa beta</p>
              <p className="typo-subtitle-2 text-[var(--dark-charcoal)]">
                Sua opinião direciona nossas próximas melhorias. Obrigado por dedicar alguns minutos!
              </p>
            </div>
          </div>
        ),
      },
      {
        id: "perfil",
        title: "Contexto de quem respondeu",
        subtitle: "Conte como você usa a plataforma para alinharmos o feedback com o seu momento de uso.",
        fields: [
          "participant_profile.area_atuacao",
          "participant_profile.tempo_experiencia",
          "participant_profile.frequencia_jornadas",
          "participant_profile.tempo_tarefa",
          "participant_profile.num_interacoes",
        ],
        render: () => (
          <div className="flex flex-col gap-4">
            <Controller
              control={form.control}
              name="participant_profile.area_atuacao"
              render={({ field, fieldState }) => (
                <div className="flex flex-col gap-2">
                  <p className="typo-body-1 text-[var(--dark-charcoal)]">Área de atuação</p>
                  <Select onValueChange={field.onChange} value={field.value}>
                    <SelectTrigger className="w-full">
                      <SelectValue placeholder="Selecione sua área (opcional)" />
                    </SelectTrigger>
                    <SelectContent className="w-full">
                      <SelectItem value="ux-design">UX Design</SelectItem>
                      <SelectItem value="produto">Produto</SelectItem>
                      <SelectItem value="pesquisa">Pesquisa</SelectItem>
                      <SelectItem value="engenharia">Engenharia</SelectItem>
                      <SelectItem value="outra">Outra</SelectItem>
                    </SelectContent>
                  </Select>
                  {fieldState.error && (
                    <span className="field-error" role="alert">
                      {fieldState.error.message}
                    </span>
                  )}
                </div>
              )}
            />

            <Controller
              control={form.control}
              name="participant_profile.tempo_experiencia"
              render={({ field, fieldState }) => (
                <div className="flex flex-col gap-2">
                  <p className="typo-body-1 text-[var(--dark-charcoal)]">Tempo de experiência</p>
                  <Select onValueChange={field.onChange} value={field.value}>
                    <SelectTrigger className="w-full">
                      <SelectValue placeholder="Selecione seu tempo (opcional)" />
                    </SelectTrigger>
                    <SelectContent className="w-full">
                      <SelectItem value="menos-1-ano">Menos de 1 ano</SelectItem>
                      <SelectItem value="1-3-anos">1-3 anos</SelectItem>
                      <SelectItem value="3-5-anos">3-5 anos</SelectItem>
                      <SelectItem value="5-10-anos">5-10 anos</SelectItem>
                      <SelectItem value="10+-anos">10 anos ou mais</SelectItem>
                    </SelectContent>
                  </Select>
                  {fieldState.error && (
                    <span className="field-error" role="alert">
                      {fieldState.error.message}
                    </span>
                  )}
                </div>
              )}
            />

            <Controller
              control={form.control}
              name="participant_profile.frequencia_jornadas"
              render={({ field, fieldState }) => (
                <div className="flex flex-col gap-2">
                  <p className="typo-body-1 text-[var(--dark-charcoal)]">Frequência de criação de jornadas</p>
                  <Select onValueChange={field.onChange} value={field.value}>
                    <SelectTrigger className="w-full">
                      <SelectValue placeholder="Selecione a frequência" />
                    </SelectTrigger>
                    <SelectContent className="w-full">
                      <SelectItem value="raramente">Raramente</SelectItem>
                      <SelectItem value="ocasionalmente">Ocasionalmente</SelectItem>
                      <SelectItem value="frequentemente">Frequentemente</SelectItem>
                      <SelectItem value="semanal">Semanalmente</SelectItem>
                    </SelectContent>
                  </Select>
                  {fieldState.error && (
                    <span className="field-error" role="alert">
                      {fieldState.error.message}
                    </span>
                  )}
                </div>
              )}
            />

            <Controller
              control={form.control}
              name="participant_profile.tempo_tarefa"
              render={({ field, fieldState }) => (
                <div className="flex flex-col gap-2">
                  <p className="typo-body-1 text-[var(--dark-charcoal)]">Tempo investido nesta jornada</p>
                  <Select onValueChange={field.onChange} value={field.value}>
                    <SelectTrigger className="w-full">
                      <SelectValue placeholder="Selecione o tempo" />
                    </SelectTrigger>
                    <SelectContent className="w-full">
                      <SelectItem value="menos-5-min">Menos de 5 min</SelectItem>
                      <SelectItem value="5-10-min">5-10 min</SelectItem>
                      <SelectItem value="10-20-min">10-20 min</SelectItem>
                      <SelectItem value="20+-min">Mais de 20 min</SelectItem>
                    </SelectContent>
                  </Select>
                  {fieldState.error && (
                    <span className="field-error" role="alert">
                      {fieldState.error.message}
                    </span>
                  )}
                </div>
              )}
            />

            <Controller
              control={form.control}
              name="participant_profile.num_interacoes"
              render={({ field, fieldState }) => (
                <div className="flex flex-col gap-2">
                  <p className="typo-body-1 text-[var(--dark-charcoal)]">Número de interações com a IA</p>
                  <Select onValueChange={field.onChange} value={field.value}>
                    <SelectTrigger className="w-full">
                      <SelectValue placeholder="Selecione a quantidade" />
                    </SelectTrigger>
                    <SelectContent className="w-full">
                      <SelectItem value="1">1</SelectItem>
                      <SelectItem value="2-3">2-3</SelectItem>
                      <SelectItem value="4-5">4-5</SelectItem>
                      <SelectItem value="6+">6 ou mais</SelectItem>
                    </SelectContent>
                  </Select>
                  {fieldState.error && (
                    <span className="field-error" role="alert">
                      {fieldState.error.message}
                    </span>
                  )}
                </div>
              )}
            />
          </div>
        ),
      },
      {
        id: "escala-1",
        title: "Avaliação rápida (1 a 5)",
        subtitle: "Use a escala de concordância para avaliarmos a qualidade da jornada e o apoio da IA.",
        fields:
          (scaleQuestionChunks[0]?.map(
            (question) => `scale_answers.${question.question_key}` as const
          ) ?? []) satisfies FieldPath<EvaluationFormData>[],
        render: () => (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {scaleQuestionChunks[0]?.map((question) => (
              <Controller
                key={question.question_key}
                control={form.control}
                name={`scale_answers.${question.question_key}`}
                render={({ field, fieldState }) => (
                  <div className="flex flex-col gap-3 rounded-[12px] border border-[var(--light-silver)] bg-white px-4 py-3 shadow-sm">
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex flex-col">
                        <p className="typo-subtitle-2 text-[var(--dark-charcoal)]">{question.question_label}</p>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {likertLabels.map((label, index) => {
                        const value = index + 1;
                        const isSelected = field.value === value;

                        return (
                          <button
                            key={label}
                            type="button"
                            onClick={() => field.onChange(value)}
                            className={`flex flex-1 min-w-[120px] items-center justify-center gap-2 rounded-[10px] border px-3 py-2 text-center transition ${
                              isSelected
                                ? "border-[var(--verdigris)] bg-[var(--ghost-white)] text-[var(--verdigris)]"
                                : "border-[var(--light-silver)] bg-white text-[var(--dark-charcoal)]"
                            }`}
                            aria-pressed={isSelected}
                            aria-label={`${label} (nota ${value})`}
                          >
                            <span className="text-sm font-semibold">{value}</span>
                            <span className="text-xs text-left">{label}</span>
                          </button>
                        );
                      })}
                    </div>

                    {fieldState.error && (
                      <span className="field-error" role="alert">
                        {fieldState.error.message}
                      </span>
                    )}
                  </div>
                )}
              />
            ))}
          </div>
        ),
      },
      ...scaleQuestionChunks.slice(1).map((chunk, index) => ({
        id: `escala-${index + 2}`,
        title: "Avaliação rápida (1 a 5)",
        subtitle: "Use a escala de concordância para avaliarmos a qualidade da jornada e o apoio da IA.",
        fields:
          chunk.map((question) => `scale_answers.${question.question_key}` as const) satisfies FieldPath<EvaluationFormData>[],
        render: () => (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {chunk.map((question) => (
              <Controller
                key={question.question_key}
                control={form.control}
                name={`scale_answers.${question.question_key}`}
                render={({ field, fieldState }) => (
                  <div className="flex flex-col gap-3 rounded-[12px] border border-[var(--light-silver)] bg-white px-4 py-3 shadow-sm">
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex flex-col">
                        <p className="typo-subtitle-2 text-[var(--dark-charcoal)]">{question.question_label}</p>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {likertLabels.map((label, i) => {
                        const value = i + 1;
                        const isSelected = field.value === value;

                        return (
                          <button
                            key={label}
                            type="button"
                            onClick={() => field.onChange(value)}
                            className={`flex flex-1 min-w-[120px] items-center justify-center gap-2 rounded-[10px] border px-3 py-2 text-center transition ${
                              isSelected
                                ? "border-[var(--verdigris)] bg-[var(--ghost-white)] text-[var(--verdigris)]"
                                : "border-[var(--light-silver)] bg-white text-[var(--dark-charcoal)]"
                            }`}
                            aria-pressed={isSelected}
                            aria-label={`${label} (nota ${value})`}
                          >
                            <span className="text-sm font-semibold">{value}</span>
                            <span className="text-xs text-left">{label}</span>
                          </button>
                        );
                      })}
                    </div>

                    {fieldState.error && (
                      <span className="field-error" role="alert">
                        {fieldState.error.message}
                      </span>
                    )}
                  </div>
                )}
              />
            ))}
          </div>
        ),
      })),
      {
        id: "abertas",
        title: "Feedback qualitativo",
        subtitle: "Compartilhe percepções para seguirmos evoluindo a experiência de criação de jornadas.",
        fields:
          openQuestions.map((question) => `open_answers.${question.question_key}` as const) satisfies FieldPath<EvaluationFormData>[],
        render: () => (
          <div className="flex flex-col gap-4">
            {openQuestions.map((question) => (
              <Controller
                key={question.question_key}
                control={form.control}
                name={`open_answers.${question.question_key}`}
                render={({ field, fieldState }) => (
                  <div className="flex flex-col gap-2">
                    <p className="typo-subtitle-2 text-[var(--dark-charcoal)]">{question.question_label}</p>
                    <Textarea
                      value={field.value}
                      onChange={field.onChange}
                      onBlur={field.onBlur}
                      placeholder="Digite sua resposta"
                      className="min-h-[140px]"
                    />
                    {fieldState.error && (
                      <span className="field-error" role="alert">
                        {fieldState.error.message}
                      </span>
                    )}
                  </div>
                )}
              />
            ))}
          </div>
        ),
      },
    ],
    [form.control]
  );

  const currentStep = steps[currentStepIndex];
  const isLastStep = currentStepIndex === steps.length - 1;
  const progress = ((currentStepIndex + 1) / steps.length) * 100;

  const handleNext = async () => {
    if (currentStep.fields.length > 0) {
      const isValid = await form.trigger(currentStep.fields, { shouldFocus: true });
      if (!isValid) return;
    }

    setCurrentStepIndex((index) => Math.min(index + 1, steps.length - 1));
  };

  const handlePrev = () => {
    setCurrentStepIndex((index) => Math.max(0, index - 1));
  };

  const onSubmit = form.handleSubmit(async (values) => {
    const userId = resolveUserId(user);

    if (!userId) {
      toast.error("Não foi possível identificar o usuário logado.");
      return;
    }

    await sendEvaluation({
      user_id: userId,
      form_version: "v1",
      participant_profile: {
        area_atuacao: values.participant_profile.area_atuacao || "nao-informado",
        tempo_experiencia: values.participant_profile.tempo_experiencia || "nao-informado",
        frequencia_jornadas: values.participant_profile.frequencia_jornadas,
        tempo_tarefa: values.participant_profile.tempo_tarefa,
        num_interacoes: values.participant_profile.num_interacoes,
        session_hash: values.participant_profile.session_hash ?? generateSessionId(),
        locale: values.participant_profile.locale ?? "pt-BR",
        metadata: {
          canal: values.participant_profile.canal,
          coorte: values.participant_profile.coorte,
        },
      },
      scale_answers: scaleQuestions.map((question) => ({
        construct: question.construct,
        item_code: question.item_code,
        question_key: question.question_key,
        question_label: question.question_label,
        score: values.scale_answers[question.question_key],
      })),
      open_answers: openQuestions.map((question) => ({
        question_key: question.question_key,
        question_label: question.question_label,
        response: values.open_answers[question.question_key],
      })),
    });
  });

  return (
    <Dialog open={isOpen} onOpenChange={(open) => (!open ? closeDialog() : undefined)}>
      <DialogContent className="p-0 border-0 bg-transparent [&_button.absolute.right-4.top-4]:hidden w-[min(1120px,_calc(100vw-24px))]">
        <div className="rounded-[16px] bg-[linear-gradient(90deg,_#9124FF_4.27%,_#FF6682_63.34%,_#F2E461_113.12%)] p-[1px] shadow-[0px_16px_34px_-16px_rgba(7,18,40,0.25)]">
          <div className="flex flex-col gap-6 rounded-[16px] bg-[var(--basic-ffffff,#FFF)] px-6 py-7 md:px-8">
            <FormProvider {...form}>
              <form onSubmit={onSubmit} className="flex flex-col gap-6">
                <header className="flex flex-col gap-2">
                  <span className="inline-flex w-fit items-center gap-2 rounded-full border border-[var(--light-silver)] bg-[var(--ghost-white)] px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.08em] text-[var(--independence)]">
                    Etapa {currentStepIndex + 1} de {steps.length}
                  </span>
                  <h2 className="typo-h6 text-[var(--dark-charcoal)]">{currentStep.title}</h2>
                  <p className="typo-body-2 text-[var(--independence)]">{currentStep.subtitle}</p>
                </header>

                <div className="flex flex-col gap-6">{currentStep.render()}</div>

                <div className="flex flex-col gap-4">
                  <Progress value={progress} segments={steps.length} size="md" color="teal" />

                  <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                    <div className="flex flex-row gap-3">
                      {currentStepIndex > 0 && (
                        <Button
                          unstyled
                          type="button"
                          onClick={handlePrev}
                          className="btn btn--round btn--md btn--white btn--hover-teal-border"
                          disabled={isPending}
                        >
                          Voltar
                        </Button>
                      )}
                    </div>

                    {isLastStep ? (
                      <Button
                        unstyled
                        type="submit"
                        className="btn btn--round btn--md btn--degrade"
                        disabled={isPending}
                      >
                        {isPending ? "Enviando..." : "Enviar avaliação"}
                      </Button>
                    ) : (
                      <Button
                        unstyled
                        type="button"
                        onClick={handleNext}
                        className="btn btn--round btn--md btn--degrade"
                        disabled={isPending}
                      >
                        Continuar
                      </Button>
                    )}
                  </div>
                </div>
              </form>
            </FormProvider>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
