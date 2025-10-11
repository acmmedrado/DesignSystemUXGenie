type StageInfoCardProps = {
  stage: string
  subtitle: string
  description: string
}

export function StageInfoCard({ stage, subtitle, description }: StageInfoCardProps) {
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
      {/* título do stage */}
      <span
        style={{
          color: 'var(--Base-Black, #323333)',
          fontFamily: 'Poppins',
          fontSize: '14px',
          fontStyle: 'normal',
          fontWeight: 500,
          lineHeight: '100%',
          letterSpacing: '0.175px',
        }}
      >
        {stage}
      </span>

      {/* subtítulo */}
      <span
        style={{
          color: 'var(--Base-Black, #323333)',
          fontFamily: 'Poppins',
          fontSize: '12px',
          fontStyle: 'normal',
          fontWeight: 400,
          lineHeight: '170%',
          letterSpacing: '0.12px',
        }}
      >
        {subtitle}
      </span>

      {/* descrição */}
      <span
        style={{
          color: 'var(--Base-Black, #323333)',
          fontFamily: 'Poppins',
          fontSize: '10px',
          fontStyle: 'normal',
          fontWeight: 400,
          lineHeight: '140%',
          letterSpacing: '0.04px',
          opacity: 0.8,
        }}
      >
        {description}
      </span>
    </div>
  )
}
