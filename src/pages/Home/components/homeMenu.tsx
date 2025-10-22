import { Link } from "react-router-dom";
import LogoGenieUXColor from "@/design-system/brand/LogoGenieUXColor";
import { LandingNavigation } from "./landingNavigation";
import type { LandingPageSection } from "../sections";

interface HomeMenuProps {
  sections: LandingPageSection[];
}

export function HomeMenu({ sections }: HomeMenuProps) {
  return (
    <header className="sticky top-0 z-30 border-b border-white/40 bg-[var(--ghost-white)]/85 backdrop-blur">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-4 px-5 py-5 sm:px-6 md:flex-row md:items-center md:gap-6">
        <Link to="/" className="flex items-center" aria-label="Ir para a página inicial">
          <LogoGenieUXColor className="h-12 w-auto" />
        </Link>

        <div className="flex w-full flex-1 justify-center min-w-0">
          <LandingNavigation
            sections={sections}
            variant="menu"
            className="w-full max-w-3xl"
          />
        </div>

        <div className="flex w-full justify-end md:w-auto md:flex-shrink-0">
          <Link to="/projetos" className="btn btn--round btn--md btn--degrade w-full md:w-auto">
            <span className="btn__label">Acessar</span>
          </Link>
        </div>
      </div>
    </header>
  );
}
