// src/design-system/components/CreatePersonaSteps/PersonaDataStep.tsx
import { Controller, useFormContext } from "react-hook-form";
import type { CreatePersonaFormData } from "./CreatePersonaSchema";
import { Input } from "@/design-system/atoms/input";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/design-system/atoms/select";
import { Textarea } from "@/design-system/atoms/textarea";

export function PersonaDataStep() {
  const {
    control,
    formState: { errors },
  } = useFormContext<CreatePersonaFormData>();

  return (
    <div className="flex flex-col gap-3">
      {/* Nome */}
      <Controller
        control={control}
        name="name"
        render={({ field }) => {
          const err = errors.name?.message as string | undefined;
          const id = "persona-name";
          const hintId = `${id}-hint`;
          return (
            <div>
              <Input
                id={id}
                placeholder="Nome da persona"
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

      <div className="flex flex-row items-center gap-3">
        {/* Idade */}
        <Controller
          control={control}
          name="age"
          render={({ field }) => {
            const err = errors.age?.message as string | undefined;
            const id = "persona-age";
            const hintId = `${id}-hint`;
            return (
              <div className="w-full">
                <Input
                  id={id}
                  placeholder="Idade"
                  value={field.value ?? ""}
                  onChange={field.onChange}
                  onBlur={field.onBlur}
                  aria-invalid={Boolean(err)}
                  aria-describedby={err ? hintId : undefined}
                  // se seu <Input> suporta, pode usar inputMode="numeric"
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

        {/* Gênero (Select controlado) */}
        <Controller
          control={control}
          name="gender"
          render={({ field }) => {
            const err = errors.gender?.message as string | undefined;
            const id = "persona-gender";
            const hintId = `${id}-hint`;
            return (
              <div className="w-full">
                <Select
                  value={field.value}
                  onValueChange={field.onChange}
                  // onBlur não existe no Select do shadcn, então focamos no trigger
                >
                  <SelectTrigger
                    id={id}
                    className="w-full"
                    aria-invalid={Boolean(err)}
                    aria-describedby={err ? hintId : undefined}
                    onBlur={field.onBlur as any}
                  >
                    <SelectValue placeholder="Gênero" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectGroup>
                      <SelectItem value="male">Masculino</SelectItem>
                      <SelectItem value="female">Feminino</SelectItem>
                      <SelectItem value="other">Outro</SelectItem>
                    </SelectGroup>
                  </SelectContent>
                </Select>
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

      {/* Ocupação */}
      <Controller
        control={control}
        name="occupation"
        render={({ field }) => {
          const err = errors.occupation?.message as string | undefined;
          const id = "persona-occupation";
          const hintId = `${id}-hint`;
          return (
            <div>
              <Textarea
                id={id}
                placeholder="Ocupação"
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
    </div>
  );
}
