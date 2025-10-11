import IcoLamp from "@/design-system/icons/IcoLamp";

import styles from "../JourneyGrid.module.css";

type OpportunityItemCardProps = {
  text: string
}

export function OpportunityItemCard({ text }: OpportunityItemCardProps) {
  return (
    <div className={styles.opportunityItemCard}>
      <div className={styles.opportunityItemHeader}>
        <div className={styles.opportunityItemIcon}>
          <IcoLamp size={16} color="#00B6C3" />
        </div>
        <span className={styles.opportunityItemText}>{text}</span>
      </div>
    </div>
  );
}
