import { OpportunityItemCard } from "./OpportunityItemCard";

import styles from "../JourneyGrid.module.css";

type OpportunityCardProps = {
  opportunities: {
    text: string
    tag: string
  }[]
}

export function OpportunityCard({ opportunities }: OpportunityCardProps) {
  return (
    <div className={styles.opportunityCard}>
      {opportunities.map((opp, i) => (
        <OpportunityItemCard key={i} text={opp.text} />
      ))}
    </div>
  );
}
