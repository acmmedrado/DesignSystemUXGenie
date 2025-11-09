import { Controller, useFormContext } from "react-hook-form";
import { Input } from "@/design-system/atoms/input";
import { Textarea } from "@/design-system/atoms/textarea";
import type { CreateProjectFormData } from "../CreateProjectSchema";

export function ProjectBasicsStep() {
  const {
    control,
    formState: { errors },
  } = useFormContext<CreateProjectFormData>();

  return (
    <div className="flex flex-col gap-4">
      <Controller
        control={control}
        name="basic_info.name"
        render={({ field }) => {
          const err = errors.basic_info?.name?.message as string | undefined;
          const id = "project-name";
          const hintId = `${id}-hint`;

          return (
            <div className="flex flex-col gap-2">
              <span className="typo-subtitle-2 text-[var(--dark-charcoal)]">
                Nome do projeto
              </span>
              <Input
                id={id}
                placeholder="Ex: Discovery UX Nova Base de Pagamentos"
                value={field.value ?? ""}
                onChange={field.onChange}
                onBlur={field.onBlur}
                aria-invalid={Boolean(err)}
                aria-describedby={err ? hintId : undefined}
              />
              {err && (
                <p id={hintId} className="field-error" role="alert">
                  {err}
                </p>
              )}
            </div>
          );
        }}
      />

      <Controller
        control={control}
        name="basic_info.description"
        render={({ field }) => {
          const err = errors.basic_info?.description?.message as string | undefined;
          const id = "project-description";
          const hintId = `${id}-hint`;

          return (
            <div className="flex flex-col gap-2">
              <span className="typo-subtitle-2 text-[var(--dark-charcoal)]">
                Descrição (opcional)
              </span>
              <Textarea
                id={id}
                placeholder="Resuma o objetivo do projeto e o impacto esperado."
                value={field.value ?? ""}
                onChange={field.onChange}
                onBlur={field.onBlur}
                rows={5}
                aria-invalid={Boolean(err)}
                aria-describedby={err ? hintId : undefined}
              />
              {err && (
                <p id={hintId} className="field-error" role="alert">
                  {err}
                </p>
              )}
            </div>
          );
        }}
      />
    </div>
  );
}
