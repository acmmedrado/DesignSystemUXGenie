// src/design-system/components/CreatePersonaSteps/CreatePersonaSchema.ts
import { z } from "zod";

/** String obrigatória: normaliza undefined/null para "" e valida .min(1) */
const requiredStr = (label: string) =>
  z.preprocess(
    (v) => (typeof v === "string" ? v : ""),
    z.string().trim().min(1, `${label} é obrigatório(a)`)
  );

export const CreatePersonaSchema = z.object({
  name: requiredStr("Nome"),

  /**
   * Idade:
   * - ""/undefined/null  → "Idade é obrigatória"
   * - "abc"              → "Idade deve ser um número inteiro"
   * - "0" ou negativo    → "Idade deve ser maior que 0"
   */
  age: z.preprocess(
    (v) => {
      // normaliza para string
      if (v === "" || v == null) return "";
      return typeof v === "number" ? String(v) : String(v);
    },
    z
      .string()
      .trim()
      .min(1, "Idade é obrigatória")
      .refine((s) => /^\d+$/.test(s), { message: "Idade deve ser um número inteiro" })
      .transform((s) => Number(s))
      .refine((n) => n > 0, { message: "Idade deve ser maior que 0" })
  ),

  /**
   * Gênero obrigatório.
   */
  gender: z.preprocess(
    (v) => (typeof v === "string" ? v : ""),
    z
      .string()
      .trim()
      .min(1, "Gênero é obrigatório")
      .refine((s) => ["male", "female", "other"].includes(s), {
        message: "Gênero é obrigatório",
      })
      .transform((s) => s as "male" | "female" | "other")
  ),

  occupation: requiredStr("Ocupação"),
  behavior: requiredStr("Comportamento"),
  motivation: requiredStr("Motivação"),
  frustration: requiredStr("Frustração"),
  objective: requiredStr("Objetivo"),
});

export type CreatePersonaFormData = z.infer<typeof CreatePersonaSchema>;
