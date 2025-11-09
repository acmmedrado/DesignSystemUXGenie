import { z } from "zod";

const projectCategorySchema = z.object({
  type: z.enum(["Discovery", "Prototipação", "Validação", "Acompanhamento"], {
    required_error: "Selecione uma categoria para o projeto.",
  }),
});

const projectBasicInfoSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, "Informe um nome para o projeto."),
  description: z
    .string()
    .trim()
    .max(800, "A descrição pode ter no máximo 800 caracteres.")
    .optional()
    .transform((value) => value ?? ""),
});

const projectExternalFileSchema = z.object({
  file_name: z.string().min(1),
  file_url: z
    .string()
    .trim()
    .optional()
    .transform((value) => value ?? "")
    .refine((value) => value === "" || /^https?:\/\//i.test(value), {
      message: "Informe um link válido começando com http ou https.",
    }),
  status: z.string().min(1),
  uploaded_at: z.string().min(1),
  uploaded_by: z.string().min(1),
});

const projectContextSchema = z.object({
  external_files: z.array(projectExternalFileSchema).default([]),
  prototype_link: z
    .string()
    .trim()
    .optional()
    .transform((value) => value ?? "")
    .refine((value) => value === "" || /^https?:\/\//i.test(value), {
      message: "Informe um link válido começando com http ou https.",
    }),
  allow_external_sources: z.boolean().default(false),
});

const projectCreationStyleSchema = z.object({
  concise: z.boolean().default(false),
  exploratory: z.boolean().default(false),
});

const projectSettingsSchema = z.object({
  creation_style: projectCreationStyleSchema,
  language: z
    .string()
    .trim()
    .min(1, "Selecione o idioma principal do projeto."),
});

export const CreateProjectSchema = z.object({
  category: projectCategorySchema,
  basic_info: projectBasicInfoSchema,
  context: projectContextSchema,
  settings: projectSettingsSchema,
});

export type CreateProjectFormData = z.infer<typeof CreateProjectSchema>;
export type ProjectExternalFile = z.infer<typeof projectExternalFileSchema>;
