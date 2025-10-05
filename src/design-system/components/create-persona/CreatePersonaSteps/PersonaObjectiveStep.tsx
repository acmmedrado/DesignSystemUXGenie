import { Controller, useFormContext } from "react-hook-form";
import type { CreatePersonaFormData } from "./CreatePersonaSchema";
import { Textarea } from "@/design-system/atoms/textarea";

export function PersonaObjectiveStep() {
  const { control, formState: { errors } } = useFormContext<CreatePersonaFormData>();
  const id = "persona-objective";
  const hintId = `${id}-hint`;
  const err = errors.objective?.message as string | undefined;

  return (
    <div>
      <Controller
        control={control}
        name="objective"
        render={({ field }) => (
          <Textarea
            id={id}
            className="h-[203px]"
            placeholder="Objetivo principal"
            value={field.value ?? ""}
            onChange={field.onChange}
            onBlur={field.onBlur}
            aria-invalid={Boolean(err)}
            aria-describedby={err ? hintId : undefined}
          />
        )}
      />
      {err && (
        <p id={hintId} className="field-error" role="alert">
          {err}
        </p>
      )}
    </div>
  );
}
