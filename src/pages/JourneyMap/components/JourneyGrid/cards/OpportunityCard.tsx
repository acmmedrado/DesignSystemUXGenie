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
    itemIndex: number
  ) => void;
};

export function OpportunityCard({ opportunities, onItemClick }: OpportunityCardProps) {
  return (
    <div className={styles.opportunityCard}>
      {opportunities.map((opp, i) => (
        <OpportunityItemCard
          key={i}
          text={opp.text}
          onClick={() => onItemClick?.(opp, i)}
        />
      ))}
    </div>
  );
}
