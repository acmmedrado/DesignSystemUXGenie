import * as React from "react";
import * as ProgressPrimitive from "@radix-ui/react-progress";
import { cn } from "@/lib/utils";

type ProgressProps = React.ComponentPropsWithoutRef<
  typeof ProgressPrimitive.Root
> & {
  /** 0–100 */
  value?: number;
  /** quantidade de “pedacinhos”. Quando 1 (default), mostra contínuo */
  segments?: number;
  /** altura da barra */
  size?: "sm" | "md" | "lg";
  /** espaçamento entre segmentos (px, rem, etc.) */
  gap?: string | number;
  /** cor do preenchimento */
  color?: "teal" | "degrade" | "white";
};

const sizeClass: Record<NonNullable<ProgressProps["size"]>, string> = {
  sm: "h-[6px]",
  md: "h-2", // 8px
  lg: "h-[10px]",
};

export function Progress({
  className,
  value = 0,
  segments = 1,
  size = "md",
  gap = 12,
  color = "teal",
  ...props
}: ProgressProps) {
  const pct = Math.max(0, Math.min(100, value));
  const segs = Math.max(1, Math.floor(segments));
  const perSeg = 100 / segs;
  const full = Math.floor(pct / perSeg);
  const remainder = (pct - full * perSeg) / perSeg; // 0..1

  const track = "var(--ghost-white,#F1F5F9)";
  const fill =
    color === "teal"
      ? "var(--tiffany-blue,#00B6C3)"
      : color === "degrade"
      ? "var(--btn-grad,linear-gradient(90deg,#9124FF 4.27%,#FF6682 63.34%,#F2E461 113.12%))"
      : "var(--basic-ffffff,#FFF)";

  // modo contínuo (compat total com o antigo)
  if (segs === 1) {
    return (
      <ProgressPrimitive.Root
        data-slot="progress"
        value={pct}
        max={100}
        className={cn(
          "relative w-full overflow-hidden rounded-full",
          sizeClass[size],
          "bg-[var(--ghost-white,#F1F5F9)]",
          className
        )}
        {...props}
      >
        <ProgressPrimitive.Indicator asChild>
          <div
            data-slot="progress-indicator"
            className="absolute left-0 top-0 h-full rounded-full transition-[width] duration-300"
            style={{ width: `${pct}%`, background: fill }}
          />
        </ProgressPrimitive.Indicator>
      </ProgressPrimitive.Root>
    );
  }

  // modo segmentado
  return (
    <ProgressPrimitive.Root
      data-slot="progress"
      value={pct}
      max={100}
      className={cn("w-full", className)}
      {...props}
    >
      <div
        className={cn("flex w-full", sizeClass[size])}
        style={{ gap: typeof gap === "number" ? `${gap}px` : gap }}
      >
        {Array.from({ length: segs }).map((_, i) => {
          const fillRatio =
            i < full ? 1 : i === full ? Math.max(0, Math.min(1, remainder)) : 0;
          return (
            <div
              key={i}
              className="flex-1 rounded-full overflow-hidden"
              style={{ background: track }}
              aria-hidden
            >
              <div
                className="h-full rounded-full transition-[width] duration-300"
                style={{ width: `${fillRatio * 100}%`, background: fill }}
              />
            </div>
          );
        })}
      </div>
    </ProgressPrimitive.Root>
  );
}
