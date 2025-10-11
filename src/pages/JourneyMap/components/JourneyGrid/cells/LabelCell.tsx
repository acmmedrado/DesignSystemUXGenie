import LabelCellImage from "@/design-system/icons/ImageFeeling";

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

  // define cor da borda inferior conforme fundo
  const borderColor = isHeader
    ? "var(--primary-286-d-72, #286D72)"
    : "var(--Base-White, #FFF)";

  return (
    <div
      style={{
        display: "flex",
        flexDirection: isSentiment ? "column" : "row",
        alignItems:  "center",
        justifyContent: "flex-start",
        padding: "10.677px",
        borderBottom: isLast ? "none" : `1px solid ${borderColor}`,
        borderTop: "none",
        borderLeft: "none",
        borderRight: "none",
        background: isHeader
          ? "var(--primary-286-d-72, #286D72)"
          : "var(--Grey-Grey-1, #F9F9F9)",
        color: isHeader
          ? "var(--Base-White, #FFF)"
          : "var(--colors-system-00-b-6-c-3, #00B6C3)",
        fontFamily: "Poppins",
        fontSize: isHeader ? "14px" : "12px",
        fontStyle: "normal",
        fontWeight: 400,
        lineHeight: "140%",
        letterSpacing: isHeader ? "0.035px" : "0.12px",
        alignSelf: "stretch",
        minHeight: isSentiment
          ? "clamp(180px, 18vh, 400px)"
          : "clamp(50px, 6vh, 90px)",
        position: sticky ? "sticky" : "static",
        left: sticky ? 0 : undefined,
        zIndex: sticky ? 10 : undefined,
        boxSizing: "border-box",
        marginTop: 0,
        borderTopLeftRadius: isHeader ? "12px" : "0",
        borderTopRightRadius: "0",
        textAlign: "left",
      }}
    >
      {/* label */}
      <span style={{ marginBottom: isSentiment ? "12px" : "0" }}>{label}</span>

      {/* imagem do tipo sentimento */}
      {isSentiment && (
        <div
          style={{
            flexGrow: 1,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <LabelCellImage color="#00B6C3" />
        </div>
      )}
    </div>
  );
}
