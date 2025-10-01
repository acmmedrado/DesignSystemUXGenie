import { Controller, useFormContext } from "react-hook-form";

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
import type { CreatePersonaFormData } from "./CreatePersonaSchema";

export function PersonaDataStep() {
  const { control } = useFormContext<CreatePersonaFormData>();
  return (
    <div className="flex flex-col gap-3 ">
      <Controller
        control={control}
        name="name"
        render={({ field }) => (
          <Input
            placeholder="Nome da persona"
            value={field.value}
            onChange={field.onChange}
            autoCapitalize="words"
          />
        )}
      />
      <div className="flex flex-row items-center gap-3">
        <Controller
          control={control}
          name="age"
          render={({ field }) => (
            <Input
              placeholder="Idade"
              value={field.value}
              onChange={field.onChange}
              autoCapitalize="words"
            />
          )}
        />
        <Controller
          control={control}
          name="gender"
          render={({ field }) => (
            <Select onValueChange={field.onChange} defaultValue={field.value}>
              <SelectTrigger className="w-full">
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
          )}
        />
      </div>
      <Controller
        control={control}
        name="occupation"
        render={({ field }) => (
          <Textarea
            tabIndex={2}
            placeholder="Ocupação"
            value={field.value}
            onChange={field.onChange}
            autoCapitalize="words"
          />
        )}
      />
    </div>
  );
}
