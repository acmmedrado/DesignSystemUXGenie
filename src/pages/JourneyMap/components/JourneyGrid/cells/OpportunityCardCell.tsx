type PhaseCardCellProps = {
  phase: string
  stage: string
  subtitle: string
  description: string
}

export function PhaseCardCell({ phase, stage, subtitle, description }: PhaseCardCellProps) {
  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        background: '#00B6C3', // turquesa
        border: '1px solid #FFF',
        padding: '12px',
      }}
    >
      <div
        style={{
          background: '#FFF',
          width: '100%',
          padding: '12px',
          borderRadius: '4px',
          textAlign: 'center',
        }}
      >
        <strong>{phase}</strong>
        <p>{stage}</p>
        <p>{subtitle}</p>
        <small>{description}</small>
      </div>
    </div>
  )
}
