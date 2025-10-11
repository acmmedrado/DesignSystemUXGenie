import { StageInfoCard } from '../cards/StageInfoCard'

type StageCellProps = {
  cards: {
    stage: string
    subtitle: string
    description: string
  }[]
}

export function StageCell({ cards }: StageCellProps) {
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
      {cards.map((card, i) => (
        <StageInfoCard
          key={i}
          stage={card.stage}
          subtitle={card.subtitle}
          description={card.description}
        />
      ))}
    </div>
  )
}
