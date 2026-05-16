interface Props {
  initials: string
  bg: string
  color: string
  size?: 'sm' | 'md'
  round?: boolean
}

export function Avatar({ initials, bg, color, size = 'md', round = false }: Props) {
  const dim = size === 'sm' ? '28px' : '36px'
  const fs  = size === 'sm' ? '11px' : '13px'
  return (
    <div
      style={{
        width: dim, height: dim, background: bg, color,
        borderRadius: round ? '50%' : '8px',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontSize: fs, fontWeight: 600, flexShrink: 0,
      }}
    >
      {initials}
    </div>
  )
}
