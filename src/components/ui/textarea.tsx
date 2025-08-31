import * as React from "react";

import { cn } from "@/lib/utils";

function Textarea({ className, ...props }: React.ComponentProps<"textarea">) {
  return (
    <textarea
      data-slot="textarea"
      className={cn(
        "typo-body-2 placeholder:text-[var(--dark-charcoal)] bg-[var(--ghost-white)] resize-none text-[var(--dark-charcoal)] min-h-[100px] w-full rounded-[10px] px-3 py-[10px] transition-[color,box-shadow] outline-none disabled:cursor-not-allowed disabled:opacity-50",
        className
      )}
      {...props}
    />
  );
}

export { Textarea };
