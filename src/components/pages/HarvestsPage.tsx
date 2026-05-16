import { MetricCard } from '@/components/ui/MetricCard'
import { MetricGrid } from '@/components/ui/MetricGrid'
import { SectionCard } from '@/components/ui/SectionCard'
import { StatusPill } from '@/components/ui/StatusPill'
import { BarRow } from '@/components/ui/BarRow'
import { HARVEST_METRICS, HARVEST_RECORDS, HARVEST_BAR_DATA } from '@/data'

export function HarvestsPage() {
  return (
    <div className="p-6 page-enter">
      <MetricGrid cols={4}>
        {HARVEST_METRICS.map((m) => (
          <MetricCard key={m.label} {...m} />
        ))}
      </MetricGrid>

      <div className="grid grid-cols-2 gap-4">
        <SectionCard title="Yield by Crop">
          {HARVEST_BAR_DATA.map((d) => (
            <BarRow
              key={d.label}
              label={d.label}
              pct={d.pct}
              value={`${d.kg.toLocaleString()} kg`}
              color={d.color}
            />
          ))}
        </SectionCard>

        <SectionCard title="Harvest Records">
          {/* Table header */}
          <div className="grid grid-cols-[1fr_72px_80px_72px_80px] gap-2 text-[10px] text-gray-400 font-semibold uppercase tracking-wide pb-2 border-b border-gray-100 mb-1">
            <span>Crop</span>
            <span>Plot</span>
            <span>Yield</span>
            <span>Date</span>
            <span>Status</span>
          </div>
          {HARVEST_RECORDS.map((r) => (
            <div key={r.id} className="grid grid-cols-[1fr_72px_80px_72px_80px] gap-2 items-center py-2.5 border-b border-gray-50 last:border-0">
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 bg-green-50 rounded-lg flex items-center justify-center text-sm">{r.emoji}</div>
                <span className="text-[13px] text-gray-800">{r.crop}</span>
              </div>
              <span className="text-[12px] text-gray-400">{r.plot}</span>
              <span className="text-[13px] text-gray-700">{r.yieldKg ? `${r.yieldKg.toLocaleString()} kg` : '—'}</span>
              <span className="text-[12px] text-gray-400">{r.date}</span>
              <StatusPill status={r.status} />
            </div>
          ))}
        </SectionCard>
      </div>
    </div>
  )
}
