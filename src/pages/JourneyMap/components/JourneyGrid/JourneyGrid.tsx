import type { ReactElement } from "react";

import IcoCart from "@/design-system/icons/IcoMagicpen";
import IcoRocket from "@/design-system/icons/IcoMagicpen";
import IcoUsers from "@/design-system/icons/IcoMagicpen";
import IcoChat from "@/design-system/icons/IcoMagicpen";

import { cn } from "@/lib/utils";

import styles from "./JourneyGrid.module.css";

import { LabelCell } from "./cells/LabelCell";
import { OpportunityCell } from "./cells/OpportunityCell";
import { PhaseCardCell } from "./cells/PhaseCardCell";
import { StageCell } from "./cells/StageCell";
import { SentimentCell } from "./cells/SentimentCell";
import { PainCell } from "./cells/PainCell";
import type {
  JourneyEmotion,
  JourneyOpportunity,
  JourneyPainPoints,
  JourneyStage,
} from "@/services/journey";

const phaseIcons = [IcoRocket, IcoUsers, IcoChat, IcoCart, IcoCart];

type JourneyGridProps = {
  stageData: JourneyStage[][];
  painData: JourneyPainPoints[][];
  opportunityData: JourneyOpportunity[][];
  emotionData?: JourneyEmotion[][];
};

export function JourneyGrid({
  stageData,
  painData,
  opportunityData,
  emotionData,
}: JourneyGridProps) {
  const phaseCount = Math.max(
    stageData.length,
    painData.length,
    opportunityData.length,
    emotionData?.length ?? 0,
    1
  );

  const phases = Array.from({ length: phaseCount }, (_, index) => ({
    text: `Fase ${index + 1}`,
    icon: phaseIcons[index % phaseIcons.length],
  }));

  const normalizedStageData = Array.from(
    { length: phaseCount },
    (_, index) => stageData[index] ?? []
  );
  const normalizedPainData = Array.from(
    { length: phaseCount },
    (_, index) => painData[index] ?? []
  );
  const normalizedOpportunityData = Array.from(
    { length: phaseCount },
    (_, index) => opportunityData[index] ?? []
  );
  const normalizedEmotionData = emotionData
    ? Array.from({ length: phaseCount }, (_, index) => emotionData[index] ?? [])
    : undefined;
  const hasEmotionData =
    normalizedEmotionData?.some((phase) => phase.length > 0) ?? false;

  const baseColumnMinWidth = 280;
  const baseCardMinWidth = 280;
  const cardGap = 12;

  const columnCardCounts = Array.from({ length: phaseCount }, (_, index) => {
    const counts = [
      normalizedStageData[index]?.length ?? 0,
      normalizedPainData[index]?.length ?? 0,
      normalizedOpportunityData[index]?.length ?? 0,
    ];

    if (normalizedEmotionData) {
      counts.push(normalizedEmotionData[index]?.length ?? 0);
    }

    return Math.max(...counts, 0);
  });

  const gridTemplateColumns = [
    "106.769px",
    ...columnCardCounts.map((count) => {
      if (count <= 1) {
        return `minmax(${baseColumnMinWidth}px, 1fr)`;
      }

      const minWidth =
        count * baseCardMinWidth + (count - 1) * cardGap;

      return `minmax(${Math.max(baseColumnMinWidth, minWidth)}px, 1fr)`;
    }),
  ].join(" ");

  return (
    <div
      className={cn(
        "w-full flex-1 overflow-x-auto overflow-y-hidden scroll-smooth bg-white",
        styles.journeyGridWrapper
      )}
    >
      <div
        className={cn("grid text-xs sm:text-sm md:text-base", styles.journeyGrid)}
        style={{ gridTemplateColumns }}
      >
        {/* =============================== */}
        {/* LINHA 1 – FASE */}
        {/* =============================== */}
        <div className="contents">
          <LabelCell label="Fase" variant="header" sticky isFirst />
          {phases.map((item, i) => (
            <PhaseCardCell
              key={i}
              content={item.text}
              icon={item.icon}
              isLast={i === phases.length - 1}
            />
          ))}
        </div>

        {/* =============================== */}
        {/* LINHA 2 – ESTÁGIO */}
        {/* =============================== */}
        <div className="contents">
          <LabelCell label="Estágio" sticky />
          {normalizedStageData.map((cards, i) => (
            <StageCell key={i} cards={cards} />
          ))}
        </div>

        {/* =============================== */}
        {/* LINHA 3 – SENTIMENTO */}
        {/* =============================== */}
        {hasEmotionData && normalizedEmotionData ? (
          <div className="contents">
            <LabelCell label="Sentimento" variant="sentiment" sticky />

            {(() => {
              type Acc = { elements: ReactElement[]; lastEnd: number };

              const { elements } = normalizedEmotionData.reduce<Acc>(
                (acc, phase, i) => {
                  const previousEnd = acc.lastEnd ?? 0.5;
                  const cell = (
                    <SentimentCell
                      key={i}
                      cards={phase}
                      previousEnd={previousEnd}
                    />
                  );

                  const newEnd = phase.reduce((val, c) => {
                    const next = val + c.delta;
                    return Math.min(1, Math.max(0, next));
                  }, previousEnd);

                  return {
                    elements: [...acc.elements, cell],
                    lastEnd: newEnd,
                  };
                },
                { elements: [], lastEnd: 0.5 }
              );

              return elements;
            })()}
          </div>
        ) : null}

        {/* =============================== */}
        {/* LINHA 4 – PONTOS DE DOR */}
        {/* =============================== */}
        <div className="contents">
          <LabelCell label="Pontos de dor" sticky />
          {normalizedPainData.map((cards, i) => (
            <PainCell key={i} cards={cards} />
          ))}
        </div>

        {/* =============================== */}
        {/* LINHA 5 – ÁREAS DE OPORTUNIDADE */}
        {/* =============================== */}
        <div className="contents">
          <LabelCell label="Áreas de oportunidade" sticky isLast />
          {normalizedOpportunityData.map((cards, i) => (
            <OpportunityCell key={i} cards={cards} />
          ))}
        </div>
      </div>
    </div>
  );
}
