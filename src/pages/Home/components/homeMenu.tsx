import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import LogoHome from "@/design-system/brand/LogoHome";
import { LandingNavigation } from "./landingNavigation";
import type { LandingPageSection } from "../sections";
import { cn } from "@/lib/utils";

interface HomeMenuProps {
  sections: LandingPageSection[];
}

export function HomeMenu({ sections }: HomeMenuProps) {
  const headerRef = useRef<HTMLElement | null>(null);
  const [isCompact, setIsCompact] = useState(false);

  useLayoutEffect(() => {
    if (typeof window === "undefined") return;
    const root = document.documentElement;

    const updateHeaderMetrics = () => {
      if (!headerRef.current) return;
      const { height } = headerRef.current.getBoundingClientRect();
      const offset = height + 48;
      root.style.setProperty("--home-header-height", `${height}px`);
      root.style.setProperty("--home-section-offset", `${offset}px`);
    };

    updateHeaderMetrics();
    const resizeObserver = new ResizeObserver(updateHeaderMetrics);
    resizeObserver.observe(headerRef.current);

    window.addEventListener("resize", updateHeaderMetrics);
    return () => {
      window.removeEventListener("resize", updateHeaderMetrics);
      resizeObserver.disconnect();
    };
  }, []);

  useEffect(() => {
    const handleScroll = () => setIsCompact(window.scrollY > 32);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      ref={headerRef}
      className={cn(
        "sticky top-0 z-30 bg-[#F5F5F7] transition-shadow duration-300",
        isCompact ? "shadow-[0_12px_28px_rgba(31,39,51,0.06)]" : "shadow-none"
      )}
    >
      <div
        className={cn(
          "mx-auto flex w-full max-w-6xl flex-col gap-4 px-5 sm:px-6 md:flex-row md:items-center md:gap-6",
          isCompact ? "py-3" : "py-6",
          "transition-[padding] duration-300"
        )}
      >
        {/* Logo */}
        <Link to="/" className="flex items-center" aria-label="Ir para a página inicial">
          <LogoHome
            className={cn(
              "h-20 w-auto transition-[height] duration-300 ease-out sm:h-24",
              isCompact && "h-12 sm:h-16"
            )}
          />
        </Link>

        {/* Navegação central — agora fluida */}
        <nav className="flex flex-1 justify-center overflow-x-auto">
          <LandingNavigation sections={sections} variant="menu" className="flex gap-6 md:gap-10" />
        </nav>

        {/* Botão à direita */}
        <div className="flex justify-end md:flex-shrink-0">
          <Link to="/projetos" className="btn btn--round btn--md btn--degrade">
            <span className="btn__label">Acessar</span>
          </Link>
        </div>
      </div>
    </header>
  );
}
