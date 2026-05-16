import { MetricCard } from '@/components/ui/MetricCard'
import { MetricGrid } from '@/components/ui/MetricGrid'
import { SectionCard } from '@/components/ui/SectionCard'
import { StatusPill } from '@/components/ui/StatusPill'
import { DISEASE_METRICS, DISEASE_REPORTS } from '@/data'

const DOT_COLOR: Record<string, string> = {
  active: '#dc2626',
  watch:  '#f59e0b',
  resolved: '#16a34a',
}

export function DiseasesPage() {
  return (
    <div className="p-6 page-enter">
      <MetricGrid cols={4}>
        {DISEASE_METRICS.map((m) => (
          <MetricCard key={m.label} {...m} />
        ))}
      </MetricGrid>

      <SectionCard title="Disease Reports">
        {DISEASE_REPORTS.map((d) => (
          <div key={d.id} className="flex items-start gap-3 py-4 border-b border-gray-50 last:border-0">
            <div
              className="w-3 h-3 rounded-full mt-1 shrink-0"
              style={{ background: DOT_COLOR[d.status] ?? '#999' }}
            />
            <div className="flex-1 min-w-0">
              <div className="flex items-start justify-between gap-3 mb-1">
                <p className="text-[14px] font-semibold text-gray-800">{d.name}</p>
                <StatusPill status={d.status} />
              </div>
              <p className="text-[12px] text-gray-400 mb-1">{d.zone} · Reported {d.reportedDate}</p>
              {d.affectedAnimals.length > 0 && (
                <p className="text-[12px] text-gray-500 mb-1">
                  Affected: {d.affectedAnimals.join(', ')}
                </p>
              )}
              <p className="text-[12px] text-gray-600 bg-gray-50 rounded-lg px-3 py-2 mt-2">{d.action}</p>
            </div>
          </div>
        ))}
      </SectionCard>
    </div>
  )
}
