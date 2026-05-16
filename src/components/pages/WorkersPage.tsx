import { MetricCard } from '@/components/ui/MetricCard'
import { MetricGrid } from '@/components/ui/MetricGrid'
import { SectionCard } from '@/components/ui/SectionCard'
import { StatusPill } from '@/components/ui/StatusPill'
import { Avatar } from '@/components/ui/Avatar'
import { WORKER_METRICS, WORKERS } from '@/data'

export function WorkersPage() {
  return (
    <div className="p-6 page-enter">
      <MetricGrid cols={4}>
        {WORKER_METRICS.map((m) => (
          <MetricCard key={m.label} {...m} />
        ))}
      </MetricGrid>

      <SectionCard title="Worker Directory">
        {WORKERS.map((w) => (
          <div key={w.id} className="flex items-center gap-3 py-3 border-b border-gray-50 last:border-0">
            <Avatar initials={w.initials} bg={w.avatarBg} color={w.avatarColor} round />
            <div className="flex-1 min-w-0">
              <p className="text-[13px] font-semibold text-gray-800">{w.name}</p>
              <p className="text-[11px] text-gray-400">{w.role} · {w.type}</p>
            </div>
            <StatusPill status={w.status} />
          </div>
        ))}
      </SectionCard>
    </div>
  )
}
