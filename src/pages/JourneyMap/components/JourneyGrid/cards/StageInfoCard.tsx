import styles from "../JourneyGrid.module.css";

type StageInfoCardProps = {
  stage: string
  subtitle: string
  description: string
}

export function StageInfoCard({ stage, subtitle, description }: StageInfoCardProps) {
  return (
    <div className={styles.stageInfoCard}>
      <span className={styles.stageInfoStage}>{stage}</span>
      <span className={styles.stageInfoSubtitle}>{subtitle}</span>
      <span className={styles.stageInfoDescription}>{description}</span>
    </div>
  );
}
