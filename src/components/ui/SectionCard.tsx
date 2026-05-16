import type { ReactNode } from 'react'

interface Props {
  title: string
  action?: ReactNode
  children: ReactNode
  className?: string
}

export function SectionCard({ title, action, children, className = '' }: Props) {
  return (
    <div className={`bg-white rounded-xl border border-gray-100 p-4 shadow-sm ${className}`}>
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-[13px] font-semibold text-gray-800">{title}</h3>
        {action && <div className="text-[11px] text-green-600 font-medium">{action}</div>}
      </div>
      {children}
    </div>
  )
}
