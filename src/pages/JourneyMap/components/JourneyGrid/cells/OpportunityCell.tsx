import { OpportunityCard } from "../cards/OpportunityCard"

type OpportunityCellProps = {
  cards: (
    | { opportunities: { text: string; tag: string }[] }
    | { items: string[] } // compatibilidade com o formato anterior
  )[]
}

export function OpportunityCell({ cards }: OpportunityCellProps) {
  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'row', // 👈 lado a lado
        alignItems: 'stretch',
        justifyContent: 'flex-start',
        width: 'fit-content', // 👈 define a largura da coluna conforme conteúdo
        boxSizing: 'border-box',
      }}
    >
      {cards.map((card, i) => {
        // compatibilidade automática com os dois formatos:
        const opportunities =
          "opportunities" in card
            ? card.opportunities
            : card.items.map(item => ({ text: item, tag: "now" }))

        return <OpportunityCard key={i} opportunities={opportunities} />
      })}
    </div>
  )
}
