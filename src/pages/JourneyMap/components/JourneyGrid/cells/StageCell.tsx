import { StageInfoCard } from "../cards/StageInfoCard";

import styles from "../JourneyGrid.module.css";

type StageCellProps = {
  cards: {
    stage: string
    subtitle: string
    description: string
  }[]
}

export function StageCell({ cards }: StageCellProps) {
  return (
    <div className={styles.cardRow}>
      {cards.map((card, i) => (
        <StageInfoCard
          key={i}
          stage={card.stage}
          subtitle={card.subtitle}
          description={card.description}
        />
      ))}
    </div>
  );
}
