import styles from "../JourneyGrid.module.css";

type ContentCellProps = {
  content: string
}

export function ContentCell({ content }: ContentCellProps) {
  return <div className={styles.contentCell}>{content}</div>;
}
