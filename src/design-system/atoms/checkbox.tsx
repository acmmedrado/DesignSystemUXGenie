// src/design-system/atoms/checkbox.tsx
import * as React from "react";
import * as CheckboxPrimitive from "@radix-ui/react-checkbox";
import { CheckIcon, MinusIcon } from "lucide-react";
import { cn } from "@/lib/utils";

type CheckboxProps = React.ComponentPropsWithoutRef<typeof CheckboxPrimitive.Root> & {
  sizePx?: number;    // padrão 18 (Figma)
  radiusPx?: number;  // padrão 7  (Figma)
};

const Checkbox = React.forwardRef<
  React.ElementRef<typeof CheckboxPrimitive.Root>,
  CheckboxProps
>(({ className, sizePx = 18, radiusPx = 7, style, ...props }, ref) => {
  const iconPx = Math.round(sizePx * 0.75);

  return (
    <CheckboxPrimitive.Root
      ref={ref}
      data-slot="checkbox"
      // dimensões/raio via inline para evitar “ponto” (Tailwind JIT)
      style={{ width: sizePx, height: sizePx, borderRadius: radiusPx, ...style }}
      className={cn(
        "group inline-flex items-center justify-center select-none outline-none transition-colors",
        "disabled:cursor-not-allowed disabled:opacity-50",
        // base Figma
        "border-[1.4px] bg-[var(--checkbox-bg,#FFF)] border-[var(--checkbox-border,#9D9D9D)]",
        // marcado/indeterminado
        "data-[state=checked]:bg-[var(--checkbox-checked-bg,var(--primary,#F7931A))]",
        "data-[state=checked]:border-[var(--checkbox-checked-bg,var(--primary,#F7931A))]",
        "data-[state=indeterminate]:bg-[var(--checkbox-checked-bg,var(--primary,#F7931A))]",
        "data-[state=indeterminate]:border-[var(--checkbox-checked-bg,var(--primary,#F7931A))]",
        "data-[state=checked]:text-[var(--on-primary,#FFF)] data-[state=indeterminate]:text-[var(--on-primary,#FFF)]",
        // foco e erro
        "focus-visible:ring-[3px] focus-visible:ring-ring/45 focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:border-ring",
        "aria-invalid:border-destructive aria-invalid:focus-visible:ring-destructive/30",
        className
      )}
      {...props}
    >
      <CheckboxPrimitive.Indicator className="grid place-items-center leading-none text-current">
        <CheckIcon
          width={iconPx}
          height={iconPx}
          strokeWidth={2.25}
          className="hidden group-data-[state=checked]:block pointer-events-none"
        />
        <MinusIcon
          width={iconPx}
          height={iconPx}
          strokeWidth={2.25}
          className="hidden group-data-[state=indeterminate]:block pointer-events-none"
        />
      </CheckboxPrimitive.Indicator>
    </CheckboxPrimitive.Root>
  );
});

Checkbox.displayName = "Checkbox";
export { Checkbox };
