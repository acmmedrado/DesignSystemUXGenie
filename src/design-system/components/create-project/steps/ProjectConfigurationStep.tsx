import { Controller, useFormContext, useWatch } from "react-hook-form";
import { Checkbox } from "@/design-system/atoms/checkbox";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/design-system/atoms/select";
import type { CreateProjectFormData } from "../CreateProjectSchema";

const LANGUAGE_OPTIONS = [
  { label: "Português", value: "Português" },
  { label: "Inglês", value: "Inglês" },
  { label: "Espanhol", value: "Espanhol" },
];

export function ProjectConfigurationStep() {
  const {
    control,
    formState: { errors },
  } = useFormContext<CreateProjectFormData>();

  const creationStyle = useWatch({
    control,
    name: "settings.creation_style",
  });

  const isHybridMode = Boolean(creationStyle?.concise && creationStyle?.exploratory);

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-2">
        <span className="typo-subtitle-2 text-[var(--dark-charcoal)]">
          Como você quer que a IA atue neste projeto?
        </span>
        <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
          <Controller
            control={control}
            name="settings.creation_style.concise"
            render={({ field }) => (
              <label className="flex cursor-pointer items-start gap-3 rounded-[10px] border border-[var(--ghost-white)] bg-[var(--ghost-white)] p-3">
                <Checkbox
                  className="check"
                  sizePx={18}
                  radiusPx={7}
                  checked={field.value}
                  onCheckedChange={(checked) => field.onChange(Boolean(checked))}
                />
                <span className="flex flex-col gap-1">
                  <span className="typo-subtitle-2 text-[var(--dark-charcoal)]">
                    Conciso
                  </span>
                  <span className="typo-body-2 text-[var(--dark-charcoal)] text-opacity-80">
                    Entregáveis sintetizados, indo direto ao ponto para decisões rápidas.
                  </span>
                </span>
              </label>
            )}
          />

          <Controller
            control={control}
            name="settings.creation_style.exploratory"
            render={({ field }) => (
              <label className="flex cursor-pointer items-start gap-3 rounded-[10px] border border-[var(--ghost-white)] bg-[var(--ghost-white)] p-3">
                <Checkbox
                  className="check"
                  sizePx={18}
                  radiusPx={7}
                  checked={field.value}
                  onCheckedChange={(checked) => field.onChange(Boolean(checked))}
                />
                <span className="flex flex-col gap-1">
                  <span className="typo-subtitle-2 text-[var(--dark-charcoal)]">
                    Exploratório
                  </span>
                  <span className="typo-body-2 text-[var(--dark-charcoal)] text-opacity-80">
                    Entregáveis aprofundados, com narrativas, hipóteses e caminhos alternativos.
                  </span>
                </span>
              </label>
            )}
          />
        </div>
      </div>

      {isHybridMode && (
        <div className="flex flex-col gap-1 rounded-[12px] border border-[var(--tiffany-blue)] bg-[var(--mint-cream,#F0FFFA)] p-4">
          <span className="typo-subtitle-2 text-[var(--tiffany-blue)]">
            Modo híbrido ativo
          </span>
          <span className="typo-body-2 text-[var(--dark-charcoal)] text-opacity-80">
            As respostas combinarão síntese e exploração para equilibrar velocidade e profundidade.
          </span>
        </div>
      )}

      <Controller
        control={control}
        name="settings.language"
        render={({ field }) => {
          const err = errors.settings?.language?.message as string | undefined;
          const id = "project-language";
          const hintId = `${id}-hint`;

          return (
            <div className="flex flex-col gap-2">
              <span className="typo-subtitle-2 text-[var(--dark-charcoal)]">
                Escolha o idioma padrão dos artefatos gerados
              </span>
              <Select value={field.value} onValueChange={field.onChange}>
                <SelectTrigger id={id} aria-describedby={err ? hintId : undefined}>
                  <SelectValue placeholder="Idioma" />
                </SelectTrigger>
                <SelectContent>
                  {LANGUAGE_OPTIONS.map((option) => (
                    <SelectItem key={option.value} value={option.value}>
                      {option.label}
                    </SelectItem>
                  ))}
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
  );
}
