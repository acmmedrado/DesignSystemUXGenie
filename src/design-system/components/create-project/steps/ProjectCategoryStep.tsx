import { Controller, useFormContext } from "react-hook-form";
import { Button } from "@/design-system/atoms/button";
import type { CreateProjectFormData } from "../CreateProjectSchema";
import { cn } from "@/lib/utils";

const CATEGORY_OPTIONS: Array<{
  value: CreateProjectFormData["category"]["type"];
  title: string;
  description: string;
  badge: string;
}> = [
  {
    value: "Discovery",
    title: "Discovery",
    description:
      "Ideal para descobrir tendências, levantar hipóteses e preparar o time para decisões baseadas em aprendizados reais.",
    badge: "Início",
  },
  {
    value: "Prototipação",
    title: "Prototipação",
    description:
      "Organiza testes rápidos com protótipos e fluxos interativos para validar usabilidade e percepção de valor.",
    badge: "Iteração",
  },
  {
    value: "Validação",
    title: "Validação",
    description:
      "Focado em confirmar propostas de valor, medir aderência e reduzir incertezas antes de investimentos maiores.",
    badge: "Decisão",
  },
  {
    value: "Acompanhamento",
    title: "Acompanhamento",
    description:
      "Monitora produtos vivos, identifica desvios na experiência e antecipa oportunidades de melhoria contínua.",
    badge: "Ciclo",
  },
];

export function ProjectCategoryStep() {
  const {
    control,
    formState: { errors },
  } = useFormContext<CreateProjectFormData>();

  return (
    <div className="flex flex-col gap-4">
      <Controller
        control={control}
        name="category.type"
        render={({ field }) => {
          const err = errors.category?.type?.message as string | undefined;
          const fieldId = "project-category";
          const hintId = `${fieldId}-hint`;

          return (
            <div className="flex flex-col gap-3">
              <span
                id={fieldId}
                className="typo-subtitle-2 text-[var(--dark-charcoal)]"
              >
                Qual categoria melhor descreve o projeto?
              </span>
              <div
                className={cn(
                  "grid grid-cols-1 gap-3",
                  "md:grid-cols-2",
                )}
                role="listbox"
                aria-labelledby={fieldId}
                aria-describedby={err ? hintId : undefined}
              >
                {CATEGORY_OPTIONS.map((option) => {
                  const selected = field.value === option.value;
                  return (
                    <div
                      key={option.value}
                      className={cn(
                        "rounded-[12px] transition-all",
                        selected
                          ? "p-[1px] bg-[linear-gradient(90deg,#9124FF_4.27%,#FF6682_63.34%,#F2E461_113.12%)]"
                          : "border border-[var(--lavender-gray)]",
                      )}
                    >
                      <Button
                        unstyled
                        type="button"
                        role="option"
                        aria-selected={selected}
                        className={cn(
                          "flex h-full w-full flex-col gap-2 rounded-[11px] bg-white p-4 text-left",
                          "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--tiffany-blue)]",
                        )}
                        onClick={() => field.onChange(option.value)}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="typo-overline uppercase text-[var(--independence)]">
                            {option.badge}
                          </span>
                          <span
                            className={cn(
                              "inline-flex items-center justify-center rounded-full px-2 py-[3px] text-xs font-medium",
                              selected
                                ? "bg-[var(--tiffany-blue)] text-white"
                                : "bg-[var(--ghost-white)] text-[var(--dark-charcoal)]",
                            )}
                            aria-hidden
                          >
                            {selected ? "Selecionado" : "Selecionar"}
                          </span>
                        </div>
                        <strong className="typo-subtitle-1 text-[var(--dark-charcoal)]">
                          {option.title}
                        </strong>
                        <p className="typo-body-2 text-[var(--dark-charcoal)] text-opacity-90">
                          {option.description}
                        </p>
                      </Button>
                    </div>
                  );
                })}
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
