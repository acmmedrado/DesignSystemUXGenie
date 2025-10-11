import React, { useMemo } from "react"
import { EmotionCard } from "../cards/EmotionCard"

type EmotionDelta = {
  delta: number
  title: string
  quote: string
}

type SentimentCellProps = {
  cards: EmotionDelta[]
  previousEnd?: number
  // controles visuais para TODOS os cards desta célula
  cardHeight?: number      // ex.: 220–240
  headroom?: number        // ex.: 48–72 (empurra a curva p/ baixo)
  gapFromCurve?: number    // ex.: 96–128 (texto mais alto que a curva)
}

export function SentimentCell({
  cards,
  previousEnd = 0.5,
  cardHeight = 220,
  headroom = 64,
  gapFromCurve = 112,
}: SentimentCellProps) {
  const clamp01 = (v: number) => Math.max(0, Math.min(1, v))

  const sequence = useMemo(() => {
    let current = clamp01(previousEnd)
    return cards.map(({ delta, title, quote }) => {
      const start = current
      const end = clamp01(start + delta)
      const mid = start + (end - start) / 2
      current = end
      return { start, mid, end, title, quote }
    })
  }, [cards, previousEnd])

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "row",
        alignItems: "stretch",
        gap: 0,
        background: "#FFF",
      }}
    >
      {sequence.map((card, i) => (
        <EmotionCard
          key={`${i}-${card.title}`}
          start={card.start}
          mid={card.mid}
          end={card.end}
          title={card.title}
          quote={card.quote}
          heightPx={cardHeight} 
          headroom={headroom}
          gapFromCurve={gapFromCurve}
        />
      ))}
    </div>
  )
}
