import { Controller, useFormContext } from "react-hook-form";
import { Button } from "@/design-system/atoms/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/design-system/atoms/select";
import { Checkbox } from "@/design-system/atoms/checkbox";
import type { CreateProjectFormData } from "../CreateProjectSchema";
import { cn } from "@/lib/utils";

const ORIENTATION_OPTIONS: Array<{
  value: CreateProjectFormData["orientation"];
  label: string;
  description: string;
}> = [
  {
    value: "creative",
    label: "Criativo",
    description: "Explora ideias abertas, linguagem inspiradora e espaço para experimentação.",
  },
  {
    value: "balanced",
    label: "Equilibrado",
    description: "Combina dados e intuição para decisões rápidas com alinhamento entre áreas.",
  },
  {
    value: "structured",
    label: "Disciplinado",
    description: "Priorização rígida, linguagem objetiva e foco em documentação de evidências.",
  },
];

export function ProjectConfigurationStep() {
  const {
    control,
    formState: { errors },
  } = useFormContext<CreateProjectFormData>();

  return (
    <div className="flex flex-col gap-4">
      <Controller
        control={control}
        name="orientation"
        render={({ field }) => {
          const err = errors.orientation?.message as string | undefined;
          const hintId = "project-orientation-hint";

          return (
            <div className="flex flex-col gap-3">
              <div className="flex flex-col gap-2">
                <span className="typo-subtitle-2 text-[var(--dark-charcoal)]">
                  Defina a orientação da narrativa do projeto
                </span>
                <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
                  {ORIENTATION_OPTIONS.map((option) => {
                    const selected = field.value === option.value;
                    return (
                      <Button
                        key={option.value}
                        unstyled
                        type="button"
                        className={cn(
                          "flex flex-col items-start gap-1 rounded-[12px] border p-4 text-left transition",
                          selected
                            ? "border-transparent bg-[linear-gradient(90deg,#9124FF_4.27%,#FF6682_63.34%,#F2E461_113.12%)] text-white"
                            : "border-[var(--lavender-gray)] bg-white text-[var(--dark-charcoal)]",
                        )}
                        onClick={() => field.onChange(option.value)}
                        aria-pressed={selected}
                      >
                        <span className="typo-subtitle-1 font-semibold">
                          {option.label}
                        </span>
                        <span
                          className={cn(
                            "typo-body-2",
                            selected ? "text-white" : "text-[var(--dark-charcoal)] text-opacity-90",
                          )}
                        >
                          {option.description}
                        </span>
                      </Button>
                    );
                  })}
                </div>
              </div>

              {err && (
                <p id={hintId} className="field-error" role="alert">
                  {err}
                </p>
              )}
            </div>
          );
        }}
      />

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <Controller
          control={control}
          name="language"
          render={({ field }) => {
            const err = errors.language?.message as string | undefined;
            const id = "project-language";
            const hintId = `${id}-hint`;

            return (
              <div className="flex flex-col gap-2">
                <span className="typo-subtitle-2 text-[var(--dark-charcoal)]">
                  Selecione o idioma principal
                </span>
                <Select value={field.value} onValueChange={field.onChange}>
                  <SelectTrigger id={id} aria-describedby={err ? hintId : undefined}>
                    <SelectValue placeholder="Idioma" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="pt-BR">Português</SelectItem>
                    <SelectItem value="en-US">Inglês</SelectItem>
                    <SelectItem value="es-ES">Espanhol</SelectItem>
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

        <div className="flex flex-col gap-3">
          <Controller
            control={control}
            name="shareWithTeam"
            render={({ field }) => (
              <label className="flex cursor-pointer items-start gap-3 rounded-[10px] border border-[var(--ghost-white)] bg-[var(--ghost-white)] p-3">
                <Checkbox
                  checked={field.value}
                  onCheckedChange={(checked) => field.onChange(Boolean(checked))}
                />
                <span className="flex flex-col gap-1">
                  <span className="typo-subtitle-2 text-[var(--dark-charcoal)]">
                    Compartilhar automaticamente com o time
                  </span>
                  <span className="typo-body-2 text-[var(--dark-charcoal)] text-opacity-80">
                    Envia notificações para colaboradores convidados assim que o projeto for criado.
                  </span>
                </span>
              </label>
            )}
          />

          <Controller
            control={control}
            name="enableSmartSuggestions"
            render={({ field }) => (
              <label className="flex cursor-pointer items-start gap-3 rounded-[10px] border border-[var(--ghost-white)] bg-[var(--ghost-white)] p-3">
                <Checkbox
                  checked={field.value}
                  onCheckedChange={(checked) => field.onChange(Boolean(checked))}
                />
                <span className="flex flex-col gap-1">
                  <span className="typo-subtitle-2 text-[var(--dark-charcoal)]">
                    Ativar sugestões inteligentes
                  </span>
                  <span className="typo-body-2 text-[var(--dark-charcoal)] text-opacity-80">
                    Receba recomendações automáticas de perguntas e próximos passos alinhados ao objetivo do projeto.
                  </span>
                </span>
              </label>
            )}
          />
        </div>
      </div>
    </div>
  );
}
