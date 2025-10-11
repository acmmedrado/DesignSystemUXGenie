import { ComponentType } from "react";
import IcoArrowDown from "@/design-system/icons/IcoArrowDown";

type IconType = ComponentType<React.SVGProps<SVGSVGElement>>;

type PhaseCardCellProps = {
  content: string;
  icon?: IconType;
  isLast?: boolean; // ✅ novo
};

export function PhaseCardCell({ content, icon: Icon, isLast = false }: PhaseCardCellProps) {
  const IconComponent = Icon || IcoArrowDown;

  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: "12px",
        padding: "10.677px",
        borderRight: isLast ? "none" : "0.534px solid var(--Base-White, #FFF)", // ✅ borda branca só na direita
        background: "var(--colors-system-00-b-6-c-3, #00B6C3)",
        color: "var(--Base-White, #FFF)",
        fontFamily: "Poppins",
        fontSize: "14px",
        fontStyle: "normal",
        fontWeight: 400,
        lineHeight: "140%",
        letterSpacing: "0.035px",
        minHeight: "clamp(50px, 10%, 120px)",
        justifyContent: "flex-start",
        width: "100%",
        boxSizing: "border-box",
      }}
    >
      <IconComponent width={18} height={18} fill="#FFF" />
      <span>{content}</span>
    </div>
  );
}
