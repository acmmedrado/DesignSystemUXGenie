import LabelCellImage from "@/design-system/icons/ImageFeeling";
import { cn } from "@/lib/utils";

import styles from "../JourneyGrid.module.css";

type LabelCellProps = {
  label: string;
  sticky?: boolean;
  variant?: "default" | "header" | "sentiment";
  isFirst?: boolean;
  isLast?: boolean;
};

export function LabelCell({
  label,
  sticky = false,
  variant = "default",
  isFirst = false,
  isLast = false,
}: LabelCellProps) {
  const isHeader = variant === "header";
  const isSentiment = variant === "sentiment";

  return (
    <div
      className={cn(
        styles.labelCell,
        isHeader ? styles.labelCellHeader : undefined,
        isHeader && isFirst ? styles.labelCellHeaderFirst : undefined,
        isSentiment ? styles.labelCellSentiment : undefined,
        sticky ? styles.labelCellSticky : undefined,
        isLast ? styles.labelCellLast : undefined,
      )}
    >
      {/* label */}
      <span
        className={cn(
          styles.labelCellContent,
          isSentiment ? styles.labelCellContentSentiment : undefined,
        )}
      >
        {label}
      </span>

      {/* imagem do tipo sentimento */}
      {isSentiment && (
        <div className={styles.labelCellImageWrapper}>
          <LabelCellImage color="#00B6C3" />
        </div>
      )}
    </div>
  );
}
