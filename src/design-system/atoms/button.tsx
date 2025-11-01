import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  // base
  "inline-flex items-center justify-center gap-[12px] rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none ring-offset-background select-none",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground hover:bg-primary/90",
        destructive:
          "bg-destructive text-destructive-foreground hover:bg-destructive/90",
        outline:
          "border border-input bg-background hover:bg-accent hover:text-accent-foreground",
        secondary:
          "bg-secondary text-secondary-foreground hover:bg-secondary/80",
        ghost: "hover:bg-accent hover:text-accent-foreground",
        link: "text-primary underline-offset-4 hover:underline",

        // === VARIAÇÕES PERSONALIZADAS ===
        degrade:
          "bg-[linear-gradient(90deg,#9124FF_4.27%,#FF6682_63.34%,#F2E461_113.12%)] text-white border border-transparent hover:bg-white hover:text-[#9124FF]",
        degradeOutline:
          "border border-[#9124FF] text-[#9124FF] bg-white hover:bg-[linear-gradient(90deg,#9124FF_4.27%,#FF6682_63.34%,#F2E461_113.12%)] hover:text-white hover:border-transparent",
      },
      size: {
        default: "h-10 px-4 py-2",
        sm: "h-9 rounded-md px-3",
        lg: "h-11 rounded-md px-8",
        icon: "h-10 w-10",
      },
      iconPosition: {
        left: "flex-row",
        right: "flex-row-reverse",
        only: "justify-center",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
      iconPosition: "left",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
  /** Adiciona um ícone opcional */
  icon?: React.ReactNode;
  /** Cor do ícone (padrão: currentColor) */
  iconColor?: string;
  /** Quando true, remove estilos padrão (útil para casos especiais) */
  unstyled?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant,
      size,
      icon,
      iconPosition = "left",
      asChild = false,
      unstyled = false,
      children,
      iconColor = "currentColor",
      ...props
    },
    ref
  ) => {
    const Comp = asChild ? Slot : "button";

    if (unstyled) {
      if (asChild) {
        return (
          <Slot ref={ref} className={className} {...props}>
            {children}
          </Slot>
        );
      }

      return (
        <Comp ref={ref} className={className} {...props}>
          {icon}
          {children}
        </Comp>
      );
    }

    const classes = cn(buttonVariants({ variant, size, iconPosition }), className);

    return (
      <Comp ref={ref} className={classes} {...props}>
        {/* Ícone opcional */}
        {icon && (
          <span
            className="inline-flex items-center justify-center transition-colors duration-200"
            style={{ color: iconColor }}
          >
            {icon}
          </span>
        )}
        {/* Label */}
        {children && <span className="inline-block">{children}</span>}
      </Comp>
    );
  }
);

Button.displayName = "Button";

export { Button, buttonVariants };
