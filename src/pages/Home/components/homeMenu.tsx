// src/pages/Home/components/homeMenu.tsx
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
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
  const location = useLocation();

  useLayoutEffect(() => {
    if (typeof window === "undefined") return;
    const root = document.documentElement;

    const updateHeaderMetrics = () => {
      const el = headerRef.current;
      if (!el) return;
      const { height } = el.getBoundingClientRect();
      const offset = height + 48;
      root.style.setProperty("--home-header-height", `${height}px`);
      root.style.setProperty("--home-section-offset", `${offset}px`);
    };

    updateHeaderMetrics();

    // Corrige TS2345: só observar se o elemento existir
    const resizeObserver = new ResizeObserver(updateHeaderMetrics);
    const el = headerRef.current;
    if (el) resizeObserver.observe(el);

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

  const isOnLoginPage = location.pathname === "/acessar";
  const isOnRegistrationPage = location.pathname === "/cadastro";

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

        {/* Navegação central */}
        <nav className="flex flex-1 justify-center overflow-x-auto">
          <LandingNavigation sections={sections} variant="menu" className="flex gap-6 md:gap-10" />
        </nav>

        {/* Ações */}
        <div className="flex w-full items-center justify-center gap-3 md:w-auto md:flex-shrink-0 md:justify-end">
          <Link
            to="/cadastro"
            className={cn(
              "btn btn--round btn--md btn--degrade btn--outline transition-[box-shadow,transform] duration-300",
              isOnRegistrationPage && "shadow-[0_16px_40px_rgba(145,36,255,0.18)]"
            )}
            aria-current={isOnRegistrationPage ? "page" : undefined}
          >
            <span className="btn__label">Cadastre-se</span>
          </Link>

          <Link
            to="/acessar"
            className={cn(
              "btn btn--round btn--md btn--degrade transition-[box-shadow,transform] duration-300",
              isOnLoginPage && "shadow-[0_20px_45px_rgba(145,36,255,0.22)]"
            )}
            aria-current={isOnLoginPage ? "page" : undefined}
          >
            <span className="btn__label">Acessar</span>
          </Link>
        </div>
      </div>
    </header>
  );
}
