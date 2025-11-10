import { useEffect, useRef, useState } from "react";

import IcoArrowLeft from "@/design-system/icons/IcoArrowLeft";
import IcoArrowRight from "@/design-system/icons/IcoArrowRight";

const HOW_IT_WORKS_STEPS = [
  {
    id: "01",
    title: "Inscrição de conteúdo base na IA",
    description:
      "O processo começa com a entrada de dados de pesquisa.  Textos, entrevistas ou observações de UX, que servirão como base cognitiva para a IA.",
  },
  {
    id: "02",
    title: "Interpretação cognitiva",
    description:
      "O sistema analisa o conteúdo, identifica padrões e traduz informações em percepções sobre comportamento e motivação do usuário.",
  },
  {
    id: "03",
    title: "Geração de personas e simulações",
    description:
      "Com base na interpretação, a IA cria personas dinâmicas e executa simulações de uso, antecipando respostas e experiências possíveis.",
  },
  {
    id: "04",
    title: "Validação e aprendizado contínuo",
    description:
      "Os resultados são comparados com dados reais, refinando continuamente o modelo e aproximando a IA do raciocínio humano.",
  },
];

const SCROLL_DISTANCE_FALLBACK = 320;
const SCROLL_ANIMATION_DURATION = 400;

export function HowItWorksSection() {
  const scrollContainerRef = useRef<HTMLDivElement | null>(null);
  const [steps, setSteps] = useState(HOW_IT_WORKS_STEPS);
  const animationTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (animationTimeoutRef.current !== null) {
        clearTimeout(animationTimeoutRef.current);
      }
    };
  }, []);

  const getScrollStep = () => {
    const container = scrollContainerRef.current;

    if (!container) return SCROLL_DISTANCE_FALLBACK;

    const firstCard = container.querySelector<HTMLElement>("article");

    if (!firstCard) return SCROLL_DISTANCE_FALLBACK;

    const cardWidth = firstCard.getBoundingClientRect().width;
    const computedStyles = typeof window !== "undefined" ? window.getComputedStyle(container) : null;
    const gap = computedStyles ? parseFloat(computedStyles.columnGap || "0") : 0;

    if (Number.isNaN(gap)) {
      return cardWidth;
    }

    return cardWidth + gap;
  };

  const handleScroll = (direction: "left" | "right") => {
    const container = scrollContainerRef.current;

    if (!container) return;

    if (animationTimeoutRef.current !== null) {
      clearTimeout(animationTimeoutRef.current);
      animationTimeoutRef.current = null;
    }

    const maxScrollLeft = container.scrollWidth - container.clientWidth;
    const hasOverflow = container.scrollWidth > container.clientWidth + 1;
    const scrollStep = getScrollStep();

    if (!hasOverflow || maxScrollLeft <= 0) {
      setSteps((currentSteps) => {
        if (currentSteps.length === 0) return currentSteps;

        if (direction === "right") {
          return [...currentSteps.slice(1), currentSteps[0]];
        }

        const last = currentSteps[currentSteps.length - 1];
        return [last, ...currentSteps.slice(0, -1)];
      });

      return;
    }

    if (direction === "right") {
      const start = container.scrollLeft;

      container.scrollBy({ left: scrollStep, behavior: "smooth" });

      animationTimeoutRef.current = setTimeout(() => {
        setSteps((currentSteps) => {
          if (currentSteps.length === 0) return currentSteps;

          return [...currentSteps.slice(1), currentSteps[0]];
        });

        container.scrollLeft = start;
        animationTimeoutRef.current = null;
      }, SCROLL_ANIMATION_DURATION);

      return;
    }

    const start = container.scrollLeft;

    setSteps((currentSteps) => {
      if (currentSteps.length === 0) return currentSteps;

      const last = currentSteps[currentSteps.length - 1];
      return [last, ...currentSteps.slice(0, -1)];
    });

    const requestFrame =
      typeof window !== "undefined" && typeof window.requestAnimationFrame === "function"
        ? window.requestAnimationFrame.bind(window)
        : (callback: FrameRequestCallback) => setTimeout(callback, 0);

    requestFrame(() => {
      container.scrollLeft = start + scrollStep;
      container.scrollBy({ left: -scrollStep, behavior: "smooth" });

      animationTimeoutRef.current = setTimeout(() => {
        container.scrollLeft = start;
        animationTimeoutRef.current = null;
      }, SCROLL_ANIMATION_DURATION);
    });
  };

  return (
    <div className="mt-12 grid gap-12 px-4 sm:px-6 lg:grid-cols-[minmax(0,320px)_minmax(0,1fr)] lg:gap-16 lg:px-12 lg:mt-20">
      <div className="flex w-full flex-col items-center justify-between gap-8 text-center lg:w-[180px] lg:items-start lg:gap-0 lg:text-left">
        <div className="flex flex-col gap-3">
          <span className="typo-overline uppercase tracking-[0.16em] text-[var(--purple)]">
            O que está por trás da nossa metodologia?
          </span>
        </div>
        <div className="flex justify-center lg:justify-end">
          <div className="flex flex-col gap-4 [width:fit-content] lg:self-end">
            <p className="typo-body-2 text-[var(--outer-space)]">
              Unimos pesquisa, design e inteligência artificial para compreender o comportamento humano em profundidade.
            </p>
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => handleScroll("left")}
                aria-label="Ver etapa anterior"
                className="flex h-[62px] w-[62px] items-center justify-center rounded-2xl border border-[var(--platinum)] text-[var(--purple)] transition-colors hover:bg-[var(--purple)] hover:text-white"
              >
                <IcoArrowLeft size={24} strokeWidth={1.5} />
              </button>
              <button
                type="button"
                onClick={() => handleScroll("right")}
                aria-label="Ver próxima etapa"
                className="flex h-[62px] w-[62px] items-center justify-center rounded-2xl border border-[var(--platinum)] text-[var(--purple)] transition-colors hover:bg-[var(--purple)] hover:text-white"
              >
                <IcoArrowRight
                  size={24}
                  strokeWidth={1.5}
                  className="rotate-180 transform"
                />
              </button>
            </div>
          </div>
        </div>
      </div>
      <div className="flex flex-col gap-10 text-center lg:text-left">
        <p className="typo-h4 text-[var(--dark-charcoal)]">
          Somos um projeto que{" "}
          <span
            style={{
              background:
                "var(--Degrade, linear-gradient(90deg, #9124FF 4.27%, #FF6682 63.34%, #F2E461 113.12%))",
              backgroundClip: "text",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              color: "transparent",
              display: "inline",
              wordBreak: "keep-all",
            }}
          >
            mergulha fundo no raciocínio humano e traduz esse pensamento em inteligência
          </span>{" "}
          aplicada ao design.
        </p>
        <div className="relative">
          <div
            ref={scrollContainerRef}
            className="flex snap-x gap-4 overflow-x-auto pb-3 pr-8 sm:pr-12 xl:overflow-visible xl:pr-0"
          >
            {steps.map((step) => (
              <article
                key={step.id}
                className="flex min-w-[260px] max-w-[300px] snap-start flex-col gap-5 rounded-3xl border border-[var(--platinum)] bg-white p-6 shadow-[0_18px_40px_rgba(15,23,42,0.08)]"
              >
                <div className="flex flex-col gap-3">
                  <span className="typo-h3 text-[var(--tiffany-blue)]">{step.id}</span>
                  <h4 className="typo-h6 text-[var(--dark-charcoal)]">{step.title}</h4>
                </div>
                <p className="typo-body-2 text-[var(--outer-space)]">{step.description}</p>
              </article>
            ))}
          </div>
          <div className="pointer-events-none absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-white to-transparent xl:hidden" />
        </div>
      </div>
    </div>
  );
}
