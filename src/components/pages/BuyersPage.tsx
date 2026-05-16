import { MetricCard } from '@/components/ui/MetricCard'
import { MetricGrid } from '@/components/ui/MetricGrid'
import { SectionCard } from '@/components/ui/SectionCard'
import { StatusPill } from '@/components/ui/StatusPill'
import { Avatar } from '@/components/ui/Avatar'
import { BUYER_METRICS, BUYERS } from '@/data'

export function BuyersPage() {
  return (
    <div className="p-6 page-enter">
      <MetricGrid cols={4}>
        {BUYER_METRICS.map((m) => (
          <MetricCard key={m.label} {...m} />
        ))}
      </MetricGrid>

      <SectionCard title="Buyer Contacts">
        {BUYERS.map((b) => (
          <div key={b.id} className="flex items-center gap-4 py-3.5 border-b border-gray-50 last:border-0">
            <Avatar initials={b.initials} bg={b.avatarBg} color={b.avatarColor} round />
            <div className="flex-1 min-w-0">
              <p className="text-[14px] font-semibold text-gray-800">{b.name}</p>
              <p className="text-[12px] text-gray-400">{b.category}</p>
            </div>
            <div className="text-right mr-3">
              <p className="text-[14px] font-semibold text-gray-800">${b.monthlyRevenue.toLocaleString()}</p>
              <p className="text-[10px] text-gray-400">per month</p>
            </div>
            <StatusPill status={b.status} />
          </div>
        ))}
      </SectionCard>
    </div>
  )
}
