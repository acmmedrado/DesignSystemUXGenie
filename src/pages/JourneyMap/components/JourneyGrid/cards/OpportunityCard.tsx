import type { MouseEvent } from "react";

import { OpportunityItemCard } from "./OpportunityItemCard";

import styles from "../JourneyGrid.module.css";

type OpportunityCardProps = {
  opportunities: {
    text: string;
    tag: string;
  }[];
  onItemClick?: (
    opportunity: {
      text: string;
      tag: string;
    },
    itemIndex: number,
    target: HTMLButtonElement,
  ) => void;
};

export function OpportunityCard({ opportunities, onItemClick }: OpportunityCardProps) {
  return (
    <div className={styles.opportunityCard}>
      {opportunities.map((opp, i) => (
        <OpportunityItemCard
          key={i}
          text={opp.text}
          onClick={(event: MouseEvent<HTMLButtonElement>) =>
            onItemClick?.(opp, i, event.currentTarget)
          }
        />
      ))}
    </div>
  );
}
