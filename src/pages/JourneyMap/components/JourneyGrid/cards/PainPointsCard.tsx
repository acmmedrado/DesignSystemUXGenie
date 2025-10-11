type PainPointsCardProps = {
  items: string[]
}

export function PainPointsCard({ items }: PainPointsCardProps) {
  return (
    <div
      style={{
        background: "var(--Base-White, #FFF)",
        border: '0.534px solid var(--Grey-Grey-1, #F9F9F9)',
        padding: "4.271px 8.542px",
        display: "flex",
        gap: "12px",
        flexDirection: "column",
        minWidth: "280px", // 👉 largura mínima igual aos cards de fase
        boxSizing: "border-box",
      }}
    >
      {items.map((text, i) => (
        <div
          key={i}
          style={{
            display: "flex",
            alignItems: "flex-start",
            gap: "8px",
            fontFamily: "Poppins",
            fontSize: "12px",
            color: "var(--Base-Black, #323333)",
            lineHeight: "150%",
          }}
        >
          <span style={{ color: "#323333" }}>→</span>
          <span>{text}</span>
        </div>
      ))}
    </div>
  )
}
