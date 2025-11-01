import { type CSSProperties, type ReactNode } from "react";
import { cn } from "@/lib/utils";

type LandingSectionProps = {
  id: string;
  label: string;
  children?: ReactNode;
  variant?: "card" | "plain";
  className?: string;
  style?: CSSProperties;
};

export function LandingSection({
  id,
  label,
  children,
  variant = "card",
  className,
  style,
}: LandingSectionProps) {
  const baseStyle: CSSProperties = {
    scrollMarginTop: "var(--home-section-offset, 160px)",
    minHeight:
      "max(60vh, calc(100vh - var(--home-section-offset, 160px) - 80px))",
  };

  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      style={{ ...baseStyle, ...style }}
      className={cn(
        "flex w-full flex-col gap-8",
        variant === "card"
          ? "rounded-[32px] border border-[var(--platinum)] bg-white px-6 py-12 shadow-[0_18px_40px_rgba(15,23,42,0.05)] sm:px-10 sm:py-16"
          : "",
        className,
      )}
    >
      <h2 id={`${id}-heading`} className="sr-only">
        {label}
      </h2>
      {children}
    </section>
  );
}
