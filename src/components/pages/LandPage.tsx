import { MetricCard } from '@/components/ui/MetricCard'
import { MetricGrid } from '@/components/ui/MetricGrid'
import { SectionCard } from '@/components/ui/SectionCard'
import { StatusPill } from '@/components/ui/StatusPill'
import { LAND_METRICS, LAND_PLOTS } from '@/data'

export function LandPage() {
  return (
    <div className="p-6 page-enter">
      <MetricGrid cols={4}>
        {LAND_METRICS.map((m) => (
          <MetricCard key={m.label} {...m} />
        ))}
      </MetricGrid>

      <SectionCard title="Plots Overview">
        <div className="grid grid-cols-[56px_1fr_64px_72px_100px] gap-3 text-[10px] text-gray-400 font-semibold uppercase tracking-wide pb-2 border-b border-gray-100 mb-1">
          <span>Plot ID</span><span>Crop</span><span>Area</span><span>Soil pH</span><span>Status</span>
        </div>
        {LAND_PLOTS.map((p) => (
          <div key={p.id} className="grid grid-cols-[56px_1fr_64px_72px_100px] gap-3 items-center py-3 border-b border-gray-50 last:border-0">
            <span className="text-[12px] font-bold text-gray-600">{p.plotId}</span>
            <span className="text-[13px] text-gray-800">{p.crop}</span>
            <span className="text-[12px] text-gray-400">{p.areaHa} Ha</span>
            <span className="text-[12px] text-gray-700">{p.soilPh}</span>
            <StatusPill status={p.status} />
          </div>
        ))}
      </SectionCard>
    </div>
  )
}
