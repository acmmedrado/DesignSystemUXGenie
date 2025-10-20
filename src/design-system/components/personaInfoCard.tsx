import type React from "react";

type PersonaInfoCardProps = {
  title: string;
  text: string;
  onClick?: (event: React.MouseEvent<HTMLButtonElement>) => void;
};

const focusRingClass =
  "outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[var(--tiffany-blue)] focus-visible:ring-offset-white";

export function PersonaInfoCard({ title, text, onClick }: PersonaInfoCardProps) {
  const content = onClick ? (
    <button
      type="button"
      onClick={onClick}
      className={`typo-body-2 text-left text-[var(--dark-charcoal)] rounded-[8px] ${focusRingClass}`}
    >
      {text}
    </button>
  ) : (
    <span className="typo-body-2 text-[var(--dark-charcoal)] rounded-[8px]">
      {text}
    </span>
  );

  return (
    <div className="flex flex-col bg-white p-[22px] items-start gap-3 rounded-[8px]">
      <span className="typo-h6 text-[var(--dark-charcoal)]">{title}</span>
      {content}
    </div>
  );
}
