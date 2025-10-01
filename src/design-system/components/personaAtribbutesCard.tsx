import { Progress } from "@/design-system/atoms/progress";

type PersonaAtribbutesCardProps = {
  atribbuteName: string;
  progressLevel: number;
};

export function PersonaAtribbutesCard({
  atribbuteName,
  progressLevel,
}: PersonaAtribbutesCardProps) {
  return (
    <div className="flex flex-col gap-[10px] w-full bg-transparent items-start">
      <span className="typo-atribbute-name text-[var(--outer-space)]">
        {atribbuteName}
      </span>
      <Progress value={progressLevel} />
      <span className="flex flex-row items-center justify-between w-full">
        <span className="typo-caption text-[var(--dim-gray)]">Baixo</span>
        <span className="typo-caption text-[var(--dim-gray)]">Alto</span>
      </span>
    </div>
  );
}
