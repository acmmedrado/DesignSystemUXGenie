import styles from "../JourneyGrid.module.css";

type PainPointsCardProps = {
  items: string[]
}

export function PainPointsCard({ items }: PainPointsCardProps) {
  return (
    <div className={styles.painPointsCard}>
      {items.map((text, i) => (
        <div key={i} className={styles.painPointsItem}>
          <span className={styles.painPointsArrow}>→</span>
          <span>{text}</span>
        </div>
      ))}
    </div>
  );
}
