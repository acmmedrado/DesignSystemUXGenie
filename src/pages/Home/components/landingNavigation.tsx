import { useEffect, useState } from "react";
import type { MouseEvent as ReactMouseEvent } from "react";
import type { LandingPageSection } from "../sections";
import { cn } from "@/lib/utils";

const HOME_SECTION_OFFSET_VARIABLE = "--home-section-offset";
const FALLBACK_SECTION_OFFSET = 160;

const getSectionOffset = () => {
  if (typeof window === "undefined") {
    return FALLBACK_SECTION_OFFSET;
  }

  const styles = getComputedStyle(document.documentElement);
  const rawValue = styles.getPropertyValue(HOME_SECTION_OFFSET_VARIABLE).trim();
  const parsed = Number.parseFloat(rawValue);

  if (Number.isNaN(parsed)) {
    return FALLBACK_SECTION_OFFSET;
  }

  return parsed;
};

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
      const offset = getSectionOffset();
      const elementTop = element.getBoundingClientRect().top + window.scrollY;
      const targetPosition = Math.max(elementTop - offset, 0);

      window.scrollTo({ top: targetPosition, behavior: "smooth" });
    }

    setActiveSection(id);

    if (typeof window !== "undefined" && window.history?.replaceState) {
      window.history.replaceState(null, "", `#${id}`);
    }
  };

  return (
    <nav
      className={cn(
        "flex items-center overflow-hidden",
        variant === "floating"
          ? "sticky top-0 z-10 rounded-full border border-[var(--platinum)] bg-[var(--ghost-white)]/90 px-4 py-3 shadow-sm backdrop-blur"
          : "rounded-[100px] border border-[#D8DCE1] bg-[#F9F9F9] p-0.5",
        className,
      )}
      aria-label="Navegação da landing page"
    >
      <ul
        className={cn(
          "flex items-center overflow-x-auto",
          variant === "floating" ? "gap-2 py-1" : "gap-[6px]"
        )}
      >
        {sections.map((section) => {
          const isActive = section.id === activeSection;

          return (
            <li key={section.id} className="flex-shrink-0">
              <a
                href={`#${section.id}`}
                onClick={handleNavigate(section.id)}
                className={cn(
                  "typo-body-2 inline-flex items-center justify-center transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2",
                  variant === "floating"
                    ? "rounded-full border px-4 py-2 focus-visible:ring-[var(--purple)] focus-visible:ring-offset-[var(--ghost-white)]"
                    : "rounded-[21px] border border-transparent px-6 py-2.5 focus-visible:ring-[#00B6C3]/40 focus-visible:ring-offset-[#F5F5F7]",
                  isActive
                    ? variant === "menu"
                      ? "bg-[#00B6C3] text-white"
                      : "border-transparent bg-[var(--purple)] text-white shadow-[0_10px_25px_rgba(145,36,255,0.2)]"
                    : variant === "menu"
                      ? "text-[#1F2733] hover:bg-white"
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
