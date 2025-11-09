import { Controller, useFormContext, useWatch } from "react-hook-form";
import { SwitchSmall } from "@/design-system/atoms/SwitchSmall";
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
    <div className="flex flex-col gap-[24px]">
      {/* Estilo de criação */}
      <div className="flex flex-col gap-[12px]">
        <span className="text-[14px] font-[400] leading-[140%] text-[var(--basic-323333,#323333)] font-[Poppins]">
          Defina o estilo de criação dos artefatos:
        </span>

        <div className="flex flex-col gap-[16px]">
          <Controller
            control={control}
            name="settings.creation_style.concise"
            render={({ field }) => (
              <label className="flex cursor-pointer items-start gap-[12px]">
                <SwitchSmall
                  checked={field.value}
                  onCheckedChange={(checked) => field.onChange(Boolean(checked))}
                />
                <span className="flex flex-col gap-[2px]">
                  <span className="text-[14px] font-[400] leading-[140%] text-[var(--basic-323333,#323333)] font-[Poppins]">
                    Conciso
                  </span>
                  <span className="text-[14px] font-[400] leading-[140%] text-[var(--basic-323333,#323333)] font-[Poppins]">
                    Criações objetivas e diretas, focadas no essencial.
                  </span>
                </span>
              </label>
            )}
          />

          <Controller
            control={control}
            name="settings.creation_style.exploratory"
            render={({ field }) => (
              <label className="flex cursor-pointer items-start gap-[12px]">
                <SwitchSmall
                  checked={field.value}
                  onCheckedChange={(checked) => field.onChange(Boolean(checked))}
                />
                <span className="flex flex-col gap-[2px]">
                  <span className="text-[14px] font-[400] leading-[140%] text-[var(--basic-323333,#323333)] font-[Poppins]">
                    Exploratório
                  </span>
                  <span className="text-[14px] font-[400] leading-[140%] text-[var(--basic-323333,#323333)] font-[Poppins]">
                    Criações mais ricas, com variações, detalhes e sugestões alternativas.
                  </span>
                </span>
              </label>
            )}
          />
        </div>
      </div>

      {/* Modo híbrido */}
      {isHybridMode && (
        <div className="flex flex-col gap-[6px] rounded-[12px] border border-[var(--tiffany-blue)] bg-[var(--mint-cream,#F0FFFA)] p-[14px]">
          <span className="font-[Poppins] text-[14px] font-[400] leading-[140%] text-[var(--tiffany-blue)]">
            Modo híbrido ativo
          </span>
          <span className="font-[Poppins] text-[14px] font-[400] leading-[140%] text-[var(--basic-323333,#323333)]">
            As respostas combinarão síntese e exploração para equilibrar velocidade e profundidade.
          </span>
        </div>
      )}

      {/* Idioma */}
      <Controller
        control={control}
        name="settings.language"
        render={({ field }) => {
          const err = errors.settings?.language?.message as string | undefined;
          const id = "project-language";
          const hintId = `${id}-hint`;

          return (
            <div className="flex flex-col gap-[10px]">
              <span className="text-[14px] font-[400] leading-[140%] text-[var(--basic-323333,#323333)] font-[Poppins]">
                Selecione o idioma para os artefatos gerados pela IA
              </span>
              <div className="w-full">
                <Select value={field.value} onValueChange={field.onChange}>
                  <SelectTrigger
                    id={id}
                    aria-describedby={err ? hintId : undefined}
                    className="w-full"
                  >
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
    </div>
  );
}
