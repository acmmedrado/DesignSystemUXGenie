import { Controller, useFormContext } from "react-hook-form";
import type { CreatePersonaFormData } from "./CreatePersonaSchema";
import { Textarea } from "@/design-system/atoms/textarea";

export function PersonaBehaviorStep() {
  const { control } = useFormContext<CreatePersonaFormData>();

  return (
    <Controller
      control={control}
      name="behavior"
      render={({ field }) => (
        <Textarea
          className="h-[203px]"
          placeholder="Comportamento principal"
          value={field.value}
          onChange={field.onChange}
          autoCapitalize="words"
        />
      )}
    />
  );
}
