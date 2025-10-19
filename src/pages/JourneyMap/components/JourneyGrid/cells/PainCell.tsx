import type { CSSProperties } from "react";

import { PainPointsCard } from "../cards/PainPointsCard";

import styles from "../JourneyGrid.module.css";

type PainCellProps = {
  cards: {
    items: string[];
  }[];
  onItemClick?: (
    value: string,
    cardIndex: number,
    itemIndex: number,
    target: HTMLButtonElement,
  ) => void;
};

export function PainCell({ cards, onItemClick }: PainCellProps) {
  const cardCount = Math.max(cards.length, 1);

  return (
    <div
      className={styles.cardRow}
      style={{
        "--journey-card-count": String(cardCount),
      } as CSSProperties}
    >
      {cards.map((card, i) => (
        <PainPointsCard
          key={i}
          items={card.items}
          onItemClick={(value, itemIndex, target) =>
            onItemClick?.(value, i, itemIndex, target)
          }
        />
      ))}
    </div>
  );
}
