import { PainPointsCard } from "../cards/PainPointsCard"

type PainCellProps = {
  cards: {
    items: string[]
  }[]
}

export function PainCell({ cards }: PainCellProps) {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "row", // 👉 lado a lado (como StageCell)
        alignItems: "stretch",
        justifyContent: "flex-start",
        width: "fit-content",
        boxSizing: "border-box",
      }}
    >
      {cards.map((card, i) => (
        <PainPointsCard key={i} items={card.items} />
      ))}
    </div>
  )
}
