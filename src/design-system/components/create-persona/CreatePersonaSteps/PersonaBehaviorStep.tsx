import { Controller, useFormContext } from "react-hook-form";
import type { CreatePersonaFormData } from "./CreatePersonaSchema";
import { Textarea } from "@/design-system/atoms/textarea";

export function PersonaBehaviorStep() {
  const { control, formState: { errors } } = useFormContext<CreatePersonaFormData>();
  const id = "persona-behavior";
  const hintId = `${id}-hint`;
  const err = errors.behavior?.message as string | undefined;

  return (
    <div>
      <Controller
        control={control}
        name="behavior"
        render={({ field }) => (
          <Textarea
            id={id}
            className="h-[203px]"
            placeholder="Comportamento principal"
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
