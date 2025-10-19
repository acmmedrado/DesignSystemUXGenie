import type { CSSProperties } from "react";

import { StageInfoCard } from "../cards/StageInfoCard";

import styles from "../JourneyGrid.module.css";

type StageCellProps = {
  cards: {
    stage: string;
    subtitle: string;
    description: string;
  }[];
  onCardClick?: (card: {
    stage: string;
    subtitle: string;
    description: string;
  }, cardIndex: number) => void;
};

export function StageCell({ cards, onCardClick }: StageCellProps) {
  const cardCount = Math.max(cards.length, 1);

  return (
    <div
      className={styles.cardRow}
      style={{
        "--journey-card-count": String(cardCount),
      } as CSSProperties}
    >
      {cards.map((card, i) => (
        <StageInfoCard
          key={i}
          stage={card.stage}
          subtitle={card.subtitle}
          description={card.description}
          onClick={() => onCardClick?.(card, i)}
        />
      ))}
    </div>
  );
}
