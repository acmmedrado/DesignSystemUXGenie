import * as React from "react";
import * as CheckboxPrimitive from "@radix-ui/react-checkbox";
import { CheckIcon, MinusIcon } from "lucide-react";
import { cn } from "@/lib/utils";

type CheckboxProps = React.ComponentPropsWithoutRef<typeof CheckboxPrimitive.Root> & {
  sizePx?: number;
  radiusPx?: number;
};

const Checkbox = React.forwardRef<
  React.ElementRef<typeof CheckboxPrimitive.Root>,
  CheckboxProps
>(({ className, sizePx = 18, radiusPx = 7, style, ...props }, ref) => {
  const cssVars = {
    "--checkbox-size": `${sizePx}px`,
    "--checkbox-radius": `${radiusPx}px`,
  } as React.CSSProperties;

  return (
    <CheckboxPrimitive.Root
      ref={ref}
      data-slot="checkbox"
      className={cn("ds-checkbox", className)}
      style={{ ...cssVars, ...style }}
      {...props}
    >
      <CheckboxPrimitive.Indicator className="ds-checkbox__indicator">
        <CheckIcon className="icon-check" strokeWidth={2.25} />
        <MinusIcon className="icon-minus" strokeWidth={2.25} />
      </CheckboxPrimitive.Indicator>
    </CheckboxPrimitive.Root>
  );
});

Checkbox.displayName = "Checkbox";
export { Checkbox };
