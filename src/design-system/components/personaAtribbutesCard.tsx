// src/design-system/components/personaAtribbutesCard.tsx
import type React from "react";

import { Progress } from "@/design-system/atoms/progress";
import { cn } from "@/lib/utils";

type PersonaAtribbutesCardProps = {
  atribbuteName: string;
  progressLevel: number;
  onClick?: (event: React.MouseEvent<HTMLButtonElement>) => void;
};

const focusRingClass =
  "outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[var(--tiffany-blue)] focus-visible:ring-offset-white";

const baseClass =
  "flex w-full flex-col gap-[10px] items-start bg-transparent text-left";

export function PersonaAtribbutesCard({
  atribbuteName,
  progressLevel,
  onClick,
}: PersonaAtribbutesCardProps) {
  const content = (
    <>
      <span className="typo-atribbute-name text-[var(--outer-space)]">
        {atribbuteName}
      </span>
      <Progress value={progressLevel} />
      <span className="flex w-full flex-row items-center justify-between">
        <span className="typo-caption text-[var(--dim-gray)]">Baixo</span>
        <span className="typo-caption text-[var(--dim-gray)]">Alto</span>
      </span>
    </>
  );

  // Se houver onClick, renderiza <button>; caso contrário, <div>.
  if (onClick) {
    return (
      <button
        type="button"
        onClick={onClick}
        className={cn(baseClass, focusRingClass)}
      >
        {content}
      </button>
    );
  }

  return <div className={baseClass}>{content}</div>;
}
