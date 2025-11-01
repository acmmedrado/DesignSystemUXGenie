import { useEffect, useMemo, useState, type ReactElement } from "react";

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
import {
  JourneyCardEditDialog,
  type JourneyCardAnchorRect,
  type JourneyCardEditPayload,
  type JourneyCardSelection,
} from "./JourneyCardEditDialog";
import type {
  JourneyEmotion,
  JourneyOpportunity,
  JourneyPainPoints,
  JourneyStage,
} from "@/services/journey";

const phaseIcons = [IcoRocket, IcoUsers, IcoChat, IcoCart, IcoCart];

function cloneStageData(data: JourneyStage[][]): JourneyStage[][] {
  return data.map((phase) => phase.map((card) => ({ ...card })));
}

function clonePainData(data: JourneyPainPoints[][]): JourneyPainPoints[][] {
  return data.map((phase) => phase.map((card) => ({ items: [...card.items] })));
}

function cloneOpportunityData(
  data: JourneyOpportunity[][],
): JourneyOpportunity[][] {
  return data.map((phase) =>
    phase.map((card) => ({
      opportunities: card.opportunities.map((item) => ({ ...item })),
    })),
  );
}

function cloneEmotionData(data?: JourneyEmotion[][]): JourneyEmotion[][] {
  return (data ?? []).map((phase) => phase.map((card) => ({ ...card })));
}

type JourneyGridProps = {
  stageData: JourneyStage[][];
  painData: JourneyPainPoints[][];
  opportunityData: JourneyOpportunity[][];
  emotionData?: JourneyEmotion[][];
};

function computeAnchorRect(element: HTMLElement): JourneyCardAnchorRect {
  const rect = element.getBoundingClientRect();

  return {
    top: rect.top,
    left: rect.left,
    width: rect.width,
    height: rect.height,
  };
}

export function JourneyGrid({
  stageData,
  painData,
  opportunityData,
  emotionData,
}: JourneyGridProps) {
  const [stageCards, setStageCards] = useState<JourneyStage[][]>(
    () => cloneStageData(stageData),
  );
  const [painCards, setPainCards] = useState<JourneyPainPoints[][]>(
    () => clonePainData(painData),
  );
  const [opportunityCards, setOpportunityCards] = useState<JourneyOpportunity[][]>(
    () => cloneOpportunityData(opportunityData),
  );
  const [emotionCards, setEmotionCards] = useState<JourneyEmotion[][]>(
    () => cloneEmotionData(emotionData),
  );
  const [editingCard, setEditingCard] = useState<JourneyCardSelection | null>(
    null,
  );

  useEffect(() => {
    setStageCards(cloneStageData(stageData));
  }, [stageData]);

  useEffect(() => {
    setPainCards(clonePainData(painData));
  }, [painData]);

  useEffect(() => {
    setOpportunityCards(cloneOpportunityData(opportunityData));
  }, [opportunityData]);

  useEffect(() => {
    setEmotionCards(cloneEmotionData(emotionData));
  }, [emotionData]);

  const phaseCount = Math.max(
    stageCards.length,
    painCards.length,
    opportunityCards.length,
    emotionCards.length,
    1,
  );

  const phases = useMemo(
    () =>
      Array.from({ length: phaseCount }, (_, index) => ({
        text: `Fase ${index + 1}`,
        icon: phaseIcons[index % phaseIcons.length],
      })),
    [phaseCount],
  );

  const normalizedStageData = useMemo(
    () =>
      Array.from({ length: phaseCount }, (_, index) => stageCards[index] ?? []),
    [phaseCount, stageCards],
  );
  const normalizedPainData = useMemo(
    () => Array.from({ length: phaseCount }, (_, index) => painCards[index] ?? []),
    [phaseCount, painCards],
  );
  const normalizedOpportunityData = useMemo(
    () =>
      Array.from({ length: phaseCount }, (_, index) =>
        opportunityCards[index] ?? [],
      ),
    [phaseCount, opportunityCards],
  );
  const normalizedEmotionData = useMemo(() => {
    if (emotionCards.length === 0) return undefined;
    return Array.from({ length: phaseCount }, (_, index) =>
      emotionCards[index] ?? [],
    );
  }, [emotionCards, phaseCount]);

  const hasEmotionData =
    normalizedEmotionData?.some((phase) => phase.length > 0) ?? false;

  const baseColumnMinWidth = 280;
  const baseCardMinWidth = 280;
  const cardGap = 12;

  const columnCardCounts = useMemo(
    () =>
      Array.from({ length: phaseCount }, (_, index) => {
        const counts = [
          normalizedStageData[index]?.length ?? 0,
          normalizedPainData[index]?.length ?? 0,
          normalizedOpportunityData[index]?.length ?? 0,
        ];

        if (normalizedEmotionData) {
          counts.push(normalizedEmotionData[index]?.length ?? 0);
        }

        return Math.max(...counts, 0);
      }),
    [
      normalizedEmotionData,
      normalizedOpportunityData,
      normalizedPainData,
      normalizedStageData,
      phaseCount,
    ],
  );

  const gridTemplateColumns = useMemo(
    () =>
      [
        "106.769px",
        ...columnCardCounts.map((count) => {
          if (count <= 1) {
            return `minmax(${baseColumnMinWidth}px, 1fr)`;
          }

          const minWidth =
            count * baseCardMinWidth + (count - 1) * cardGap;

          return `minmax(${Math.max(baseColumnMinWidth, minWidth)}px, 1fr)`;
        }),
      ].join(" "),
    [columnCardCounts],
  );

  function handleDialogSave(payload: JourneyCardEditPayload) {
    switch (payload.type) {
      case "stage":
        setStageCards((previous) =>
          previous.map((phase, phaseIndex) => {
            if (phaseIndex !== payload.phaseIndex) return phase;

            return phase.map((card, cardIndex) =>
              cardIndex === payload.cardIndex
                ? { ...card, description: payload.value }
                : card,
            );
          }),
        );
        break;
      case "pain":
        setPainCards((previous) =>
          previous.map((phase, phaseIndex) => {
            if (phaseIndex !== payload.phaseIndex) return phase;

            return phase.map((card, cardIndex) => {
              if (cardIndex !== payload.cardIndex) return card;

              const items = card.items.map((item, itemIndex) =>
                itemIndex === payload.itemIndex ? payload.value : item,
              );

              return { items };
            });
          }),
        );
        break;
      case "opportunity":
        setOpportunityCards((previous) =>
          previous.map((phase, phaseIndex) => {
            if (phaseIndex !== payload.phaseIndex) return phase;

            return phase.map((card, cardIndex) => {
              if (cardIndex !== payload.cardIndex) return card;

              const opportunities = card.opportunities.map((item, itemIndex) =>
                itemIndex === payload.itemIndex
                  ? { ...item, text: payload.value }
                  : item,
              );

              return { opportunities };
            });
          }),
        );
        break;
      case "emotion":
        setEmotionCards((previous) =>
          previous.map((phase, phaseIndex) => {
            if (phaseIndex !== payload.phaseIndex) return phase;

            return phase.map((card, cardIndex) =>
              cardIndex === payload.cardIndex
                ? { ...card, quote: payload.value }
                : card,
            );
          }),
        );
        break;
    }

    setEditingCard(null);
  }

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
            <StageCell
              key={i}
              cards={cards}
              onCardClick={(target, card, cardIndex) =>
                setEditingCard({
                  type: "stage",
                  phaseIndex: i,
                  cardIndex,
                  data: { ...card },
                  anchorRect: computeAnchorRect(target),
                })
              }
            />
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
                      onCardClick={(card, cardIndex, target) => {
                        const selected = phase[cardIndex] ?? card;
                        setEditingCard({
                          type: "emotion",
                          phaseIndex: i,
                          cardIndex,
                          data: { ...selected },
                          anchorRect: computeAnchorRect(target),
                        });
                      }}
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
            <PainCell
              key={i}
              cards={cards}
              onItemClick={(value, cardIndex, itemIndex, target) =>
                setEditingCard({
                  type: "pain",
                  phaseIndex: i,
                  cardIndex,
                  itemIndex,
                  data: value,
                  anchorRect: computeAnchorRect(target),
                })
              }
            />
          ))}
        </div>

        {/* =============================== */}
        {/* LINHA 5 – ÁREAS DE OPORTUNIDADE */}
        {/* =============================== */}
        <div className="contents">
          <LabelCell label="Áreas de oportunidade" sticky isLast />
          {normalizedOpportunityData.map((cards, i) => (
            <OpportunityCell
              key={i}
              cards={cards}
              onItemClick={(item, cardIndex, itemIndex, target) =>
                setEditingCard({
                  type: "opportunity",
                  phaseIndex: i,
                  cardIndex,
                  itemIndex,
                  data: { ...item },
                  anchorRect: computeAnchorRect(target),
                })
              }
            />
          ))}
        </div>
      </div>
      <JourneyCardEditDialog
        selection={editingCard}
        onClose={() => setEditingCard(null)}
        onSave={handleDialogSave}
      />
    </div>
  );
}
