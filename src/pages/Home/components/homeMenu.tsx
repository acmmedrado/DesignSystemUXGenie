import { useLayoutEffect, useRef } from "react";
import { Link } from "react-router-dom";
import LogoHome from "@/design-system/brand/LogoHome";
import { LandingNavigation } from "./landingNavigation";
import type { LandingPageSection } from "../sections";

interface HomeMenuProps {
  sections: LandingPageSection[];
}

export function HomeMenu({ sections }: HomeMenuProps) {
  const headerRef = useRef<HTMLElement | null>(null);

  useLayoutEffect(() => {
    if (typeof window === "undefined") return;
    const headerElement = headerRef.current;
    if (!headerElement) return;

    const root = document.documentElement;
    const extraOffset = 48; // breathing space between header and sections

    const updateHeaderMetrics = () => {
      if (!headerRef.current) return;
      const { height } = headerRef.current.getBoundingClientRect();
      const sectionOffset = Math.max(height + extraOffset, 0);

      root.style.setProperty("--home-header-height", `${height}px`);
      root.style.setProperty("--home-section-offset", `${sectionOffset}px`);
    };

    updateHeaderMetrics();

    const resizeObserver =
      typeof ResizeObserver !== "undefined"
        ? new ResizeObserver(() => updateHeaderMetrics())
        : null;

    if (resizeObserver) {
      resizeObserver.observe(headerElement);
    }

    window.addEventListener("resize", updateHeaderMetrics);

    return () => {
      window.removeEventListener("resize", updateHeaderMetrics);
      resizeObserver?.disconnect();
      root.style.removeProperty("--home-header-height");
      root.style.removeProperty("--home-section-offset");
    };
  }, []);

  return (
    <header ref={headerRef} className="sticky top-0 z-30 border-b border-[#E6E8EC] bg-[#F5F5F7]">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-4 px-5 py-5 sm:px-6 md:flex-row md:items-center md:gap-6">
        <Link to="/" className="flex items-center" aria-label="Ir para a página inicial">
          <LogoHome className="h-20 w-auto sm:h-24" />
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
