import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center cursor-pointer whitespace-nowrap max-h-10 transition-all typo-button disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive",
  {
    variants: {
      variant: {
        "bg-gradient-light-rounded":
          "bg-[linear-gradient(90deg,_#9124FF_4.27%,_#FF6682_63.34%,_#F2E461_113.12%)] flex gap-[8px] py-[10px] px-3 rounded-[12px] text-white h-10",
        "bg-gradient-full-rounded":
          "bg-[linear-gradient(90deg,_#9124FF_4.27%,_#FF6682_63.34%,_#F2E461_113.12%)] py-4 px-6 rounded-[80px] text-white",
        "icon-rounded":
          "bg-[var(--ghost-white)] flex items-center justify-center h-10 w-10 rounded-[80px]",
        "icon-light-rounded":
          "bg-[var(--sea-serpent)] flex items-center justify-center size-9 rounded-[4px]",
        "bg-ghost-white":
          "bg-[var(--ghost-white)] px-6 py-4 rounded-[80px] text-[var(--verdigris)]",
        "bg-blue-with-border":
          "bg-[var(--tiffany-blue)] pr-3 pl-4 py-[10px] rounded-[12px] text-white flex gap-[8px] border border-[var(--myrtle-green)]",
        "bg-white-with-border":
          "bg-white pr-4 pl-3 py-[10px] rounded-[12px] text-[var(--verdigris)] flex gap-[8px] border border-[var(--verdigris)]",
      },
    },
  }
);

function Button({
  className,
  variant,

  asChild = false,
  ...props
}: React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean;
  }) {
  const Comp = asChild ? Slot : "button";

  return (
    <Comp
      data-slot="button"
      className={cn(buttonVariants({ variant, className }))}
      {...props}
    />
  );
}

export { Button, buttonVariants };
