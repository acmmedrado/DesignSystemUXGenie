import type { MouseEvent } from "react";

import IcoLamp from "@/design-system/icons/IcoLamp";

import styles from "../JourneyGrid.module.css";

type OpportunityItemCardProps = {
  text: string;
  onClick?: (event: MouseEvent<HTMLButtonElement>) => void;
};

export function OpportunityItemCard({ text, onClick }: OpportunityItemCardProps) {
  return (
    <button
      type="button"
      className={`${styles.cardButton} ${styles.opportunityItemCard}`}
      onClick={onClick}
      aria-label={`Editar oportunidade: ${text}`}
    >
      <div className={styles.opportunityItemHeader}>
        <div className={styles.opportunityItemIcon}>
          <IcoLamp size={16} color="#00B6C3" />
        </div>
        <span className={styles.opportunityItemText}>{text}</span>
      </div>
    </button>
  );
}
