import { ExportSquare } from "iconsax-reactjs";
import { Link } from "react-router-dom";

type InfoCardProps = {
  title: string;
  description: string;
  to?: string;
};

export function InfoCard({ title, description, to }: InfoCardProps) {
  const content = (
    <div className="flex flex-col items-start gap-1 rounded-[8px] bg-white px-[22px] py-3 transition hover:shadow-sm">
      <div className="flex w-full flex-row items-center justify-between">
        <p className="typo-subtitle-1 text-[var(--dark-charcoal)]">{title}</p>
        <ExportSquare size="18" color="var(--independence)" variant="TwoTone" />
      </div>
      <p className="typo-label text-[var(--dark-charcoal)]">{description}</p>
    </div>
  );

  if (to) {
    return (
      <Link to={to} className="block w-full max-w-[404px]" aria-label={`${title} - acessar`}>
        {content}
      </Link>
    );
  }

  return <div className="block w-full max-w-[404px]">{content}</div>;
}

export type { InfoCardProps };
