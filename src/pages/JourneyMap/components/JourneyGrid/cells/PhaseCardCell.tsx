import { ComponentType } from "react";
import IcoArrowDown from "@/design-system/icons/IcoArrowDown";

import { cn } from "@/lib/utils";

import styles from "../JourneyGrid.module.css";

type IconProps = {
  width?: number
  height?: number
  fill?: string
}

type IconType = ComponentType<IconProps>;

type PhaseCardCellProps = {
  content: string;
  icon?: IconType;
  isLast?: boolean; // ✅ novo
};

export function PhaseCardCell({ content, icon: Icon, isLast = false }: PhaseCardCellProps) {
  const IconComponent = Icon || IcoArrowDown;

  return (
    <div
      className={cn(styles.phaseCardCell, isLast ? styles.phaseCardCellLast : undefined)}
    >
      <IconComponent width={18} height={18} fill="#FFF" />
      <span>{content}</span>
    </div>
  );
}
