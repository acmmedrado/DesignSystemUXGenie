import type { MouseEvent } from "react";

import styles from "../JourneyGrid.module.css";

type PainPointsCardProps = {
  items: string[];
  onItemClick?: (
    text: string,
    itemIndex: number,
    target: HTMLButtonElement,
  ) => void;
};

export function PainPointsCard({ items, onItemClick }: PainPointsCardProps) {
  return (
    <div className={styles.painPointsCard}>
      {items.map((text, i) => (
        <button
          key={i}
          type="button"
          className={`${styles.cardButton} ${styles.painPointsItem}`}
          onClick={(event: MouseEvent<HTMLButtonElement>) =>
            onItemClick?.(text, i, event.currentTarget)
          }
          aria-label={`Editar ponto de dor: ${text}`}
        >
          <span className={styles.painPointsArrow}>→</span>
          <span>{text}</span>
        </button>
      ))}
    </div>
  );
}
