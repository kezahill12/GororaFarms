import clsx from 'clsx'
import type { MetricCard as MetricCardType } from '@/types'

interface Props extends Omit<MetricCardType, 'icon'> {
  icon?: React.ReactNode
}

export function MetricCard({ label, value, sub, trend, icon }: Props) {
  const subColor =
    trend === 'up'   ? 'text-green-600' :
    trend === 'down' ? 'text-red-500'   :
                       'text-gray-400'

  return (
    <div className="bg-white rounded-xl border border-gray-100 p-4 flex flex-col gap-1 shadow-sm">
      {icon && <div className="mb-1">{icon}</div>}
      <p className="text-[11px] text-gray-400 font-medium uppercase tracking-wide">{label}</p>
      <p className="text-2xl font-semibold text-gray-900 leading-tight">{value}</p>
      <p className={clsx('text-[11px]', subColor)}>{sub}</p>
    </div>
  )
}
