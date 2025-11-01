import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

import { Button } from "@/design-system/atoms/button";
import { cn } from "@/lib/utils";

type StartCreatingCtaProps = {
  className?: string;
};

export function StartCreatingCta({ className }: StartCreatingCtaProps) {
  return (
    <div className={cn("start-creating-cta", className)}>
      <Button
        asChild
        unstyled
        className="btn btn--round btn--lg start-creating-cta__primary"
      >
        <Link to="/cadastro">Comece a criar</Link>
      </Button>

      <Button
        asChild
        unstyled
        className="btn btn--icon-only start-creating-cta__arrow"
      >
        <Link to="/projetos" aria-label="Ir para projetos">
          <ArrowRight className="start-creating-cta__icon" />
        </Link>
      </Button>
    </div>
  );
}
