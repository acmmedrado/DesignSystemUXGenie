import type { CSSProperties } from "react";

import { OpportunityCard } from "../cards/OpportunityCard";

import styles from "../JourneyGrid.module.css";

type OpportunityCellProps = {
  cards: (
    | { opportunities: { text: string; tag: string }[] }
    | { items: string[] } // compatibilidade com o formato anterior
  )[];
  onItemClick?: (
    opportunity: { text: string; tag: string },
    cardIndex: number,
    itemIndex: number,
    target: HTMLButtonElement,
  ) => void;
};

export function OpportunityCell({ cards, onItemClick }: OpportunityCellProps) {
  const cardCount = Math.max(cards.length, 1);

  return (
    <div
      className={styles.cardRow}
      style={{
        "--journey-card-count": String(cardCount),
      } as CSSProperties}
    >
      {cards.map((card, i) => {
        // compatibilidade automática com os dois formatos:
        const opportunities =
          "opportunities" in card
            ? card.opportunities
            : card.items.map(item => ({ text: item, tag: "now" }));

        return (
          <OpportunityCard
            key={i}
            opportunities={opportunities}
            onItemClick={(item, itemIndex, target) =>
              onItemClick?.(item, i, itemIndex, target)
            }
          />
        );
      })}
    </div>
  );
}
