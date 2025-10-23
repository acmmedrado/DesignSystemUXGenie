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

  useEffect(() => {
    if (typeof window === "undefined") return;

    let animationFrame = 0;

    const handleScroll = () => {
      if (animationFrame) {
        cancelAnimationFrame(animationFrame);
      }

      animationFrame = window.requestAnimationFrame(() => {
        const shouldCompact = window.scrollY > 32;
        setIsCompact((current) => (current === shouldCompact ? current : shouldCompact));
      });
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (animationFrame) {
        cancelAnimationFrame(animationFrame);
      }
    };
  }, []);

  return (
    <header
      ref={headerRef}
      className={cn(
        "sticky top-0 z-30 bg-[#F5F5F7] transition-shadow duration-300",
        isCompact ? "shadow-[0_12px_28px_rgba(31,39,51,0.06)]" : "shadow-none",
      )}
    >
      <div
        className={cn(
          "mx-auto flex w-full max-w-6xl flex-col gap-4 px-5 sm:px-6 md:flex-row md:items-center md:gap-6",
          isCompact ? "py-3" : "py-6",
          "transition-[padding] duration-300",
        )}
      >
        <Link to="/" className="flex items-center" aria-label="Ir para a página inicial">
          <LogoHome
            className={cn(
              "h-20 w-auto transition-[height] duration-300 ease-out sm:h-24",
              isCompact && "h-12 sm:h-16",
            )}
          />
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
