import { Bug, Heart, CloudRain, Package, LucideIcon } from 'lucide-react'
import { SectionCard } from '@/components/ui/SectionCard'
import { StatusPill } from '@/components/ui/StatusPill'
import { ALERTS } from '@/data'
import type { Alert } from '@/types'

const CATEGORY_ICON: Record<Alert['category'], LucideIcon> = {
  disease:   Bug,
  animal:    Heart,
  weather:   CloudRain,
  inventory: Package,
}

const CATEGORY_COLORS: Record<Alert['category'], { bg: string; icon: string }> = {
  disease:   { bg: '#fee2e2', icon: '#dc2626' },
  animal:    { bg: '#fee2e2', icon: '#dc2626' },
  weather:   { bg: '#fef3c7', icon: '#d97706' },
  inventory: { bg: '#dbeafe', icon: '#1d4ed8' },
}

export function AlertsPage() {
  return (
    <div className="p-6 page-enter">
      <SectionCard title={`Active Alerts (${ALERTS.length})`}>
        {ALERTS.map((a) => {
          const Icon = CATEGORY_ICON[a.category]
          const colors = CATEGORY_COLORS[a.category]
          return (
            <div key={a.id} className="flex items-start gap-4 py-4 border-b border-gray-50 last:border-0">
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                style={{ background: colors.bg }}
              >
                <Icon size={18} style={{ color: colors.icon } as React.CSSProperties} />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-[14px] font-semibold text-gray-800 mb-0.5">{a.title}</p>
                <p className="text-[12px] text-gray-500 mb-1">{a.description}</p>
                <p className="text-[10px] text-gray-400">{a.timeAgo}</p>
              </div>
              <StatusPill status={a.severity} />
            </div>
          )
        })}
      </SectionCard>
    </div>
  )
}
