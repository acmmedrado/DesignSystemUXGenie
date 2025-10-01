import z from "zod";

export const CreatePersonaSchema = z.object({
  name: z.string().min(3, "Nome é obrigatório"),
  age: z.coerce.number().int().min(1, "Idade é obrigatória"),
  gender: z.enum(["male", "female", "other"]),
  occupation: z.string().min(3),
  behavior: z.string().min(1, "Comportamento é obrigatório"),
  motivation: z.string().min(1, "Motivação é obrigatório"),
  frustration: z.string().min(1, "Frustração é obrigatório"),
  objective: z.string().min(1, "Frustração é obrigatório"),
});

export type CreatePersonaFormData = z.infer<typeof CreatePersonaSchema>;
