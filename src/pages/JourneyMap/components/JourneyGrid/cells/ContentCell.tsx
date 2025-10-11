type ContentCellProps = {
  content: string
}

export function ContentCell({ content }: ContentCellProps) {
  return (
    <div
      style={{
        background: '#FFF8E1', // amarelo claro pra testar
        border: '1px solid #00B6C3',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        minHeight: "clamp(50px, 10%, 120px)",
        color: '#333',
      }}
    >
      {content}
    </div>
  )
}
