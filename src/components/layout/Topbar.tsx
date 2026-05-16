import { Bell } from 'lucide-react'
import type { PageKey } from '@/types'

const PAGE_LABELS: Record<PageKey, string> = {
  dashboard: 'Dashboard',
  harvests:  'Harvests',
  sales:     'Sales',
  expenses:  'Expenses',
  inventory: 'Inventory',
  workers:   'Workers',
  land:      'Land & Plots',
  cattle:    'Cattle Management',
  weather:   'Weather',
  diseases:  'Disease Monitoring',
  alerts:    'Alerts',
  reports:   'Reports',
  ai:        'AI Insights',
  buyers:    'Buyers',
}

interface Props {
  page: PageKey
  alertCount?: number
}

export function Topbar({ page, alertCount = 0 }: Props) {
  return (
    <header className="flex items-center justify-between px-6 py-3 bg-white border-b border-gray-100 sticky top-0 z-10">
      <h1 className="text-[15px] font-semibold text-gray-900">
        {PAGE_LABELS[page]}
      </h1>
      <div className="flex items-center gap-3">
        {alertCount > 0 && (
          <div className="flex items-center gap-1.5 bg-red-50 text-red-700 text-[11px] font-medium px-3 py-1 rounded-full">
            <Bell size={12} />
            {alertCount} Alerts
          </div>
        )}
        <div
          className="w-8 h-8 rounded-full flex items-center justify-center text-[12px] font-semibold"
          style={{ background: '#1e3d24', color: '#c8e86a' }}
        >
          JM
        </div>
      </div>
    </header>
  )
}
