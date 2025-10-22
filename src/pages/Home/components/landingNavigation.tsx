import { useEffect, useState } from "react";
import type { MouseEvent as ReactMouseEvent } from "react";
import type { LandingPageSection } from "../sections";
import { cn } from "@/lib/utils";

type LandingNavigationProps = {
  sections: LandingPageSection[];
  variant?: "floating" | "menu";
  className?: string;
};

export function LandingNavigation({
  sections,
  variant = "floating",
  className,
}: LandingNavigationProps) {
  const [activeSection, setActiveSection] = useState(() => sections[0]?.id ?? "");

  useEffect(() => {
    setActiveSection(sections[0]?.id ?? "");
  }, [sections]);

  useEffect(() => {
    if (!sections.length) return;
    if (typeof window === "undefined" || typeof IntersectionObserver === "undefined") {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleEntries = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        const mostVisible = visibleEntries[0];
        if (mostVisible?.target?.id) {
          setActiveSection(mostVisible.target.id);
        }
      },
      {
        root: null,
        rootMargin: "-45% 0px -45% 0px",
        threshold: [0, 0.25, 0.5, 0.75, 1],
      },
    );

    sections.forEach((section) => {
      const element = document.getElementById(section.id);
      if (element) {
        observer.observe(element);
      }
    });

    return () => {
      sections.forEach((section) => {
        const element = document.getElementById(section.id);
        if (element) {
          observer.unobserve(element);
        }
      });
      observer.disconnect();
    };
  }, [sections]);

  if (!sections.length) {
    return null;
  }

  const handleNavigate = (id: string) => (event: ReactMouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();

    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }

    setActiveSection(id);

    if (typeof window !== "undefined" && window.history?.replaceState) {
      window.history.replaceState(null, "", `#${id}`);
    }
  };

  return (
    <nav
      className={cn(
        "rounded-full border px-4 py-3 shadow-sm backdrop-blur",
        variant === "floating" &&
          "sticky top-0 z-10 border-[var(--platinum)] bg-[var(--ghost-white)]/90",
        variant === "menu" &&
          "border-[rgba(255,255,255,0.4)] bg-white/80 px-2 py-2 shadow-[0px_20px_60px_rgba(145,36,255,0.18)]",
        className,
      )}
      aria-label="Navegação da landing page"
    >
      <ul className="flex gap-2 overflow-x-auto py-1">
        {sections.map((section) => {
          const isActive = section.id === activeSection;

          return (
            <li key={section.id} className="flex-shrink-0">
              <a
                href={`#${section.id}`}
                onClick={handleNavigate(section.id)}
                className={cn(
                  "typo-body-2 inline-flex items-center rounded-full border px-4 py-2 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2",
                  variant === "floating"
                    ? "focus-visible:ring-[var(--purple)] focus-visible:ring-offset-[var(--ghost-white)]"
                    : "focus-visible:ring-[rgba(255,255,255,0.6)] focus-visible:ring-offset-[rgba(255,255,255,0.2)]",
                  isActive
                    ? variant === "menu"
                      ? "border-transparent bg-[linear-gradient(97deg,_#38D7E8_0%,_#8A22FF_100%)] text-white shadow-[0_12px_30px_rgba(56,215,232,0.35)]"
                      : "border-transparent bg-[var(--purple)] text-white shadow-[0_10px_25px_rgba(145,36,255,0.2)]"
                    : variant === "menu"
                      ? "border-transparent bg-transparent text-[var(--independence)] hover:bg-white/70"
                      : "border-[var(--platinum)] bg-white text-[var(--independence)] hover:border-[var(--purple)]"
                )}
                aria-current={isActive ? "true" : undefined}
              >
                {section.label}
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
