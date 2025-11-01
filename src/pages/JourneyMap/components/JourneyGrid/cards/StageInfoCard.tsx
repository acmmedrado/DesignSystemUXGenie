import type { MouseEvent } from "react";

import styles from "../JourneyGrid.module.css";

type StageInfoCardProps = {
  stage: string;
  subtitle: string;
  description: string;
  onClick?: (event: MouseEvent<HTMLButtonElement>) => void;
};

export function StageInfoCard({
  stage,
  subtitle,
  description,
  onClick,
}: StageInfoCardProps) {
  return (
    <button
      type="button"
      className={`${styles.cardButton} ${styles.stageInfoCard}`}
      onClick={onClick}
      aria-label={`Editar estágio ${stage}`}
    >
      <span className={styles.stageInfoStage}>{stage}</span>
      <span className={styles.stageInfoSubtitle}>{subtitle}</span>
      <span className={styles.stageInfoDescription}>{description}</span>
    </button>
  );
}
