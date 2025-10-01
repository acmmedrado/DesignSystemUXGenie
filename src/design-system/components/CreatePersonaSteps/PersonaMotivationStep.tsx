import { Controller, useFormContext } from "react-hook-form";
import type { CreatePersonaFormData } from "./CreatePersonaSchema";
import { Textarea } from "@/design-system/atoms/textarea";

export function PersonaMotivationStep() {
  const { control } = useFormContext<CreatePersonaFormData>();

  return (
    <Controller
      control={control}
      name="motivation"
      render={({ field }) => (
        <Textarea
          className="h-[203px]"
          placeholder="Motivação principal"
          value={field.value}
          onChange={field.onChange}
          autoCapitalize="words"
        />
      )}
    />
  );
}
