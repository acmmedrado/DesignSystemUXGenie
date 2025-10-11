import { OpportunityItemCard } from "./OpportunityItemCard"

type OpportunityCardProps = {
  opportunities: {
    text: string
    tag: string
  }[]
}

export function OpportunityCard({ opportunities }: OpportunityCardProps) {
  return (
    <div
      style={{
         display: 'flex',
        flexDirection: 'column',
        gap: '8px',
        border: '0.534px solid var(--Grey-Grey-1, #F9F9F9)',
        background: 'var(--Base-White, #FFF)',
        padding: '12px',
        boxSizing: 'border-box',
        width: '100%',
        minWidth: '280px', // 👈 tamanho mínimo solicitado
        maxWidth: '380px', // opcional: impede que o card fique largo demais
      }}
    >
      {opportunities.map((opp, i) => (
        <OpportunityItemCard key={i} text={opp.text} />
      ))}
    </div>
  )
}
