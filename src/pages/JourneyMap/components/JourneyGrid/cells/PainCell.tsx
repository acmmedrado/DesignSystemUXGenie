import { PainPointsCard } from "../cards/PainPointsCard";

import styles from "../JourneyGrid.module.css";

type PainCellProps = {
  cards: {
    items: string[]
  }[]
}

export function PainCell({ cards }: PainCellProps) {
  return (
    <div className={styles.cardRow}>
      {cards.map((card, i) => (
        <PainPointsCard key={i} items={card.items} />
      ))}
    </div>
  );
}
