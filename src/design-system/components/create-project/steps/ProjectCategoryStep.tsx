import { Controller, useFormContext } from "react-hook-form";
import { Button } from "@/design-system/atoms/button";
import type { CreateProjectFormData } from "../CreateProjectSchema";
import { cn } from "@/lib/utils";

const CATEGORY_OPTIONS: Array<{
  value: CreateProjectFormData["category"]["type"];
  title: string;
  description: string;
  pro?: boolean;
}> = [
  {
    value: "Discovery",
    title: "Discovery",
    description: "Ideal para levantar contexto, gerar personas e mapas de empatia",
    pro: false,
  },
  {
    value: "Prototipação",
    title: "Prototipação",
    description: "Agrupe wireframes e protótipos interativos",
    pro: true,
  },
  {
    value: "Validação",
    title: "Validação",
    description: "Reúna testes de usabilidade, roteiros e feedbacks",
    pro: true,
  },
  {
    value: "Acompanhamento",
    title: "Acompanhamento",
    description: "Centraliza relatórios de analytics, heatmaps e pesquisas contínuas",
    pro: true,
  },
];

export function ProjectCategoryStep() {
  const {
    control,
    formState: { errors },
  } = useFormContext<CreateProjectFormData>();

  return (
    <div className="flex flex-col pt-10">
      <Controller
        control={control}
        name="category.type"
        render={({ field }) => {
          const err = errors.category?.type?.message as string | undefined;
          const fieldId = "project-category";
          const hintId = `${fieldId}-hint`;

          return (
            <div className="flex flex-col">
              <div
                className="grid grid-cols-1 gap-8 md:grid-cols-2"
                role="listbox"
                aria-labelledby={fieldId}
                aria-describedby={err ? hintId : undefined}
              >
                {CATEGORY_OPTIONS.map((option) => {
                  const selected = field.value === option.value;
                  return (
                    <div key={option.value} className="relative">
                      {option.pro && (
                        <div className="absolute -top-4 right-4 z-10 flex items-center gap-1 rounded-[6px] bg-[var(--tiffany-blue)] px-2 py-[3px] text-[13px] font-medium text-white shadow-sm">
                          <span aria-hidden>✓</span> PRO
                        </div>
                      )}

                      <Button
                        unstyled
                        type="button"
                        role="option"
                        aria-selected={selected}
                        className={cn(
                          "flex h-full w-full flex-col items-center justify-center gap-2 rounded-[12px] border border-[#D9D9D9] bg-white px-[22px] py-[22px] text-center transition-all",
                          selected && "border-[var(--tiffany-blue)] shadow-sm",
                          "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--tiffany-blue)]"
                        )}
                        onClick={() => field.onChange(option.value)}
                      >
                        <strong
                          className="text-[#000] text-center font-[500] text-[16px] leading-[130%] tracking-[0.08px] font-[Poppins]"
                        >
                          {option.title}
                        </strong>
                        <p
                          className="typo-subtitle-2 text-[var(--dark-charcoal)"
                        >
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
