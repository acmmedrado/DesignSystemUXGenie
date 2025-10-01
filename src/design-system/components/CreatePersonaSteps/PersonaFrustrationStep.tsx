import { Controller, useFormContext } from "react-hook-form";
import type { CreatePersonaFormData } from "./CreatePersonaSchema";
import { Textarea } from "@/design-system/atoms/textarea";

export function PersonaFrustrationStep() {
  const { control } = useFormContext<CreatePersonaFormData>();

  return (
    <Controller
      control={control}
      name="frustration"
      render={({ field }) => (
        <Textarea
          className="h-[203px]"
          placeholder="Principal dor ou frustração"
          value={field.value}
          onChange={field.onChange}
          autoCapitalize="words"
        />
      )}
    />
  );
}
