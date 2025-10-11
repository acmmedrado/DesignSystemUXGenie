import IcoLamp from "@/design-system/icons/IcoLamp"

type OpportunityItemCardProps = {
  text: string
}

export function OpportunityItemCard({ text }: OpportunityItemCardProps) {
  return (
    <div
      style={{
        background: "var(--Base-White, #FFF)",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        position: "relative",
        boxSizing: "border-box",
        fontFamily: "Poppins",
        color: "var(--Base-Black, #000)",
      }}
    >
      {/* Linha com ícone e texto */}
      <div
        style={{
          display: "flex",
          alignItems: "flex-start",
          gap: "8px",
          lineHeight: "150%",
        }}
      >
        <div style={{ flexShrink: 0, marginTop: "2px" }}>
          <IcoLamp size={16} color="#00B6C3" />
        </div>
        <span
          style={{
            fontSize: "12px",
            fontStyle: "normal",
            fontWeight: 400,
            letterSpacing: "0.12px",
            lineHeight: "150%",
            textAlign: "left",
          }}
        >
          {text}
        </span>
      </div>
    </div>
  )
}
