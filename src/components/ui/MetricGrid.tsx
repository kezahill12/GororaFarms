import type { ReactNode } from 'react'

interface Props {
  children: ReactNode
  cols?: 2 | 3 | 4
}

const colMap = { 2: 'grid-cols-2', 3: 'grid-cols-3', 4: 'grid-cols-4' }

export function MetricGrid({ children, cols = 4 }: Props) {
  return (
    <div className={`grid ${colMap[cols]} gap-3 mb-5`}>
      {children}
    </div>
  )
}
