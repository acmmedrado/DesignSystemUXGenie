import { Controller, useFormContext } from "react-hook-form";
import type { CreatePersonaFormData } from "./CreatePersonaSchema";
import { Textarea } from "@/design-system/atoms/textarea";

export function PersonaObjectiveStep() {
  const { control } = useFormContext<CreatePersonaFormData>();

  return (
    <Controller
      control={control}
      name="objective"
      render={({ field }) => (
        <Textarea
          className="h-[203px]"
          placeholder="Principal objetivo"
          value={field.value}
          onChange={field.onChange}
          autoCapitalize="words"
        />
      )}
    />
  );
}
