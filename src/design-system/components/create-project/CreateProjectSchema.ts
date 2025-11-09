import { z } from "zod";

export const CreateProjectSchema = z.object({
  category: z.enum(["discovery", "prototyping", "validation", "monitoring"], {
    required_error: "Selecione uma categoria para o projeto.",
  }),
  orientation: z.enum(["creative", "balanced", "structured"], {
    required_error: "Escolha o estilo de orientação do projeto.",
  }),
  language: z.enum(["pt-BR", "en-US", "es-ES"], {
    required_error: "Selecione o idioma principal do projeto.",
  }),
  shareWithTeam: z.boolean().default(false),
  enableSmartSuggestions: z.boolean().default(true),
  allowExternalSources: z.boolean().default(true),
  enableAdaptiveInsights: z.boolean().default(true),
  prototypeLink: z
    .string()
    .trim()
    .optional()
    .transform((value) => value ?? "")
    .refine((value) => value === "" || /^https?:\/\//i.test(value), {
      message: "Informe um link válido começando com http ou https.",
    }),
  contextNotes: z
    .string()
    .max(600, "Descreva o contexto em até 600 caracteres.")
    .optional()
    .transform((value) => value ?? ""),
  name: z
    .string()
    .trim()
    .min(1, "Informe um nome para o projeto."),
  description: z
    .string()
    .max(800, "A descrição pode ter no máximo 800 caracteres.")
    .optional()
    .transform((value) => value ?? ""),
});

export type CreateProjectFormData = z.infer<typeof CreateProjectSchema>;
