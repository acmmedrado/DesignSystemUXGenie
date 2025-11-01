import React, { type CSSProperties, type MouseEvent } from "react";

import { cn } from "@/lib/utils";

import styles from "../JourneyGrid.module.css";

type EmotionCardProps = {
  start: number
  mid: number
  end: number
  title: string
  quote: string
  anchorT?: number          // 0..1: ponto da curva onde nasce o risco (opcional)
  gapFromCurve?: number     // px: distância do topo do texto até a curva (default 64)
  headroom?: number         // px: empurra a curva para baixo (default 0)
  heightPx?: number         // px: altura do card (default 150)
  topSpace?: number         // px: força topo absoluto do risco (opcional)
  onClick?: (event: MouseEvent<HTMLButtonElement>) => void
}

export function EmotionCard({
  start,
  mid,
  end,
  title,
  quote,
  anchorT,
  gapFromCurve = 64,
  headroom = 0,
  heightPx = 150,
  topSpace,
  onClick,
}: EmotionCardProps) {
  const width = 280
  const height = heightPx

  // métrica do texto/risco
  const TEXT_MAX_W = 240
  const H_GAP = 10
  const LINE_THICK = 2
  const TAIL_DOWN = 6
  const SAFE_TOP = 28      // respiro mínimo superior
  const SAFE_SIDE = 12     // margem lateral segura

  // mapeia [0..1] p/ Y com headroom
  const getY = (v: number) => {
    const minY = 40 + headroom
    const maxY = height - 40
    return maxY - v * (maxY - minY)
  }

  const yStart = getY(start)
  const yMid = getY(mid)
  const yEnd = getY(end)

  // curva orgânica (Bézier cúbica) com amplitude dinâmica
  const baseAmp = 28
  const dynAmp =
    baseAmp + Math.min(22, Math.abs(yMid - yStart) * 0.35 + Math.abs(yEnd - yMid) * 0.25)

  const P0 = { x: 0, y: yStart }
  const C1 = { x: width * 0.25, y: yStart - dynAmp }
  const C2 = { x: width * 0.75, y: yMid + dynAmp }
  const P3 = { x: width, y: yEnd }
  const path = `M${P0.x} ${P0.y} C${C1.x} ${C1.y}, ${C2.x} ${C2.y}, ${P3.x} ${P3.y}`

  // Bézier helpers
  const cubic = (p0: number, p1: number, p2: number, p3: number, t: number) => {
    const u = 1 - t
    return u*u*u*p0 + 3*u*u*t*p1 + 3*u*t*t*p2 + t*t*t*p3
  }

  // âncora (pico) por padrão
  const tAnchor = (() => {
    if (anchorT != null) return anchorT
    let bestT = 0.6, bestY = Infinity
    for (let i = 10; i <= 90; i += 2) {
      const t = i / 100
      const y = cubic(P0.y, C1.y, C2.y, P3.y, t)
      if (y < bestY) { bestY = y; bestT = t }
    }
    return bestT
  })()

  const markerX = cubic(P0.x, C1.x, C2.x, P3.x, tAnchor)
  const markerY = cubic(P0.y, C1.y, C2.y, P3.y, tAnchor)

  // topo do risco: folga mínima no topo
  const desiredTopByGap = Math.max(SAFE_TOP, markerY - gapFromCurve)
  let lineTopY = typeof topSpace === "number" ? topSpace : desiredTopByGap
  lineTopY = Math.max(SAFE_TOP, Math.min(lineTopY, markerY - 8))

  // decisão de lado: zonas nas bordas + fallback por espaço disponível
  const ratio = markerX / width
  const ZONE_FORCE_LEFT = 0.66   // ≥66% → força ESQUERDA
  const ZONE_FORCE_RIGHT = 0.34  // ≤34% → força DIREITA

  let goesRight: boolean
  if (ratio >= ZONE_FORCE_LEFT) {
    goesRight = false
  } else if (ratio <= ZONE_FORCE_RIGHT) {
    goesRight = true
  } else {
    const fitsRight = markerX + H_GAP + TEXT_MAX_W <= width - SAFE_SIDE
    const fitsLeft  = markerX - H_GAP - TEXT_MAX_W >= SAFE_SIDE
    goesRight = fitsRight || !fitsLeft
  }

  const leftPercent = (markerX / width) * 100
  const topPercent  = (lineTopY / height) * 100

  const cardStyle: CSSProperties = { height: `${height}px` }
  const textStyle: (CSSProperties & Record<"--emotion-gap", string>) = {
    top: `${topPercent}%`,
    left: `${leftPercent}%`,
    "--emotion-gap": `${H_GAP}px`,
  }

  return (
    <button
      type="button"
      className={cn(styles.cardButton, styles.emotionCard)}
      style={cardStyle}
      onClick={onClick}
      aria-label={`Editar sentimento ${title}`}
    >
      <svg
        viewBox={`0 0 ${width} ${height}`}
        preserveAspectRatio="none"
        className={styles.emotionCardSvg}
      >
        <path
          d={path}
          fill="none"
          stroke="#00B6C3"
          strokeWidth={2.5}
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
        />
        <circle cx={markerX} cy={markerY} r={3.5} fill="#00B6C3" />
        <line
          x1={markerX}
          y1={markerY}
          x2={markerX}
          y2={lineTopY}
          stroke="#00B6C3"
          strokeWidth={LINE_THICK}
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
        />
        <line
          x1={markerX}
          y1={markerY}
          x2={markerX}
          y2={markerY + TAIL_DOWN}
          stroke="#00B6C3"
          strokeWidth={LINE_THICK}
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
        />
      </svg>

      {/* texto ao lado, alinhado ao topo do risco */}
      <div
        className={cn(
          styles.emotionTextContainer,
          goesRight ? styles.emotionTextRight : styles.emotionTextLeft,
        )}
        style={textStyle}
      >
        <p className={styles.emotionTitle}>
          {title}
        </p>
        <p className={styles.emotionQuote}>
          “{quote}”
        </p>
      </div>
    </button>
  );
}
