import { Controller, useFormContext } from "react-hook-form";
import type { CreatePersonaFormData } from "./CreatePersonaSchema";
import { Textarea } from "@/design-system/atoms/textarea";

export function PersonaFrustrationStep() {
  const { control, formState: { errors } } = useFormContext<CreatePersonaFormData>();
  const id = "persona-frustration";
  const hintId = `${id}-hint`;
  const err = errors.frustration?.message as string | undefined;

  return (
    <div>
      <Controller
        control={control}
        name="frustration"
        render={({ field }) => (
          <Textarea
            id={id}
            className="h-[203px]"
            placeholder="Principal dor ou frustração"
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
