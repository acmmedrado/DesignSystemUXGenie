import { useEffect, useState } from "react";
import type { MouseEvent as ReactMouseEvent } from "react";
import type { LandingPageSection } from "../sections";

type LandingNavigationProps = {
  sections: LandingPageSection[];
};

export function LandingNavigation({ sections }: LandingNavigationProps) {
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
      className="sticky top-0 z-10 rounded-full border border-[var(--platinum)] bg-[var(--ghost-white)]/90 px-4 py-3 shadow-sm backdrop-blur"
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
                className={`typo-body-2 inline-flex items-center rounded-full border px-4 py-2 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--purple)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--ghost-white)] ${
                  isActive
                    ? "border-transparent bg-[var(--purple)] text-white shadow-[0_10px_25px_rgba(145,36,255,0.2)]"
                    : "border-[var(--platinum)] bg-white text-[var(--independence)] hover:border-[var(--purple)]"
                }`}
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
