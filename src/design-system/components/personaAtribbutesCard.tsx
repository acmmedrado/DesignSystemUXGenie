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

export function PersonaAtribbutesCard({
  atribbuteName,
  progressLevel,
  onClick,
}: PersonaAtribbutesCardProps) {
  const Wrapper = onClick ? "button" : "div";

  return (
    <Wrapper
      {...(onClick ? { type: "button", onClick } : {})}
      className={cn(
        "flex w-full flex-col gap-[10px] items-start bg-transparent text-left",
        onClick ? focusRingClass : null,
      )}
    >
      <span className="typo-atribbute-name text-[var(--outer-space)]">
        {atribbuteName}
      </span>
      <Progress value={progressLevel} />
      <span className="flex flex-row items-center justify-between w-full">
        <span className="typo-caption text-[var(--dim-gray)]">Baixo</span>
        <span className="typo-caption text-[var(--dim-gray)]">Alto</span>
      </span>
    </Wrapper>
  );
}
