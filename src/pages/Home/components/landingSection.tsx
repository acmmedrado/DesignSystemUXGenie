import { type ReactNode } from "react";

type LandingSectionProps = {
  id: string;
  label: string;
  children?: ReactNode;
};

export function LandingSection({ id, label, children }: LandingSectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      style={{
        scrollMarginTop: "var(--home-section-offset, 160px)",
        minHeight:
          "max(60vh, calc(100vh - var(--home-section-offset, 160px) - 80px))",
      }}
      className="flex w-full flex-col gap-8 rounded-[32px] border border-[var(--platinum)] bg-white px-6 py-12 shadow-[0_18px_40px_rgba(15,23,42,0.05)] sm:px-10 sm:py-16"
    >
      <h2 id={`${id}-heading`} className="sr-only">
        {label}
      </h2>
      {children}
    </section>
  );
}
