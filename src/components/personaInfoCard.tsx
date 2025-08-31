type PersonaInfoCardProps = {
  title: string;
  text: string;
};

export function PersonaInfoCard({ title, text }: PersonaInfoCardProps) {
  return (
    <div className="flex flex-col bg-white p-[22px] items-start gap-3 rounded-[8px]">
      <span className="typo-h6 text-[var(--dark-charcoal)]">{title}</span>
      <span className="typo-body-2 text-[var(--dark-charcoal)] rounded-[8px]">
        {text}
      </span>
    </div>
  );
}
