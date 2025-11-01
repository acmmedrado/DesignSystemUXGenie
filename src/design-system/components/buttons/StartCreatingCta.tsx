import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

import { Button } from "@/design-system/atoms/button";
import { cn } from "@/lib/utils";

type StartCreatingCtaProps = {
  className?: string;
};

export function StartCreatingCta({ className }: StartCreatingCtaProps) {
  return (
    <div
      className={cn(
        "inline-flex min-h-[56px] items-center gap-[6px] overflow-hidden rounded-full border border-[#D8DCE1] bg-white/80 px-1 py-1 shadow-[0_12px_40px_rgba(31,39,51,0.06)] backdrop-blur",
        className
      )}
    >
      <Button
        asChild
        unstyled
        className="rounded-[21px] px-7 py-2 text-[18px] font-medium leading-[22px] tracking-[0.015em] text-[#1F2733] transition-colors duration-200 hover:text-[#10141a] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A0FF] focus-visible:ring-offset-2 focus-visible:ring-offset-white"
      >
        <Link to="/cadastro">Comece a criar</Link>
      </Button>

      <Button
        asChild
        unstyled
        className="group inline-flex h-[48px] w-[72px] items-center justify-center rounded-full bg-[radial-gradient(78.9%_118.7%_at_18.8%_13.7%,#9124FF_0%,#FF6682_48.96%,#F2E461_100%)] text-white shadow-[0_10px_30px_rgba(145,36,255,0.35)] transition-shadow duration-200 hover:shadow-[0_16px_36px_rgba(145,36,255,0.45)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A0FF] focus-visible:ring-offset-2 focus-visible:ring-offset-white"
      >
        <Link to="/projetos" aria-label="Ir para projetos">
          <ArrowRight className="h-5 w-5 transition-transform duration-200 group-hover:translate-x-1" />
        </Link>
      </Button>
    </div>
  );
}
