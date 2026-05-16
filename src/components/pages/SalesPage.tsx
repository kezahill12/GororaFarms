import { MetricCard } from '@/components/ui/MetricCard'
import { MetricGrid } from '@/components/ui/MetricGrid'
import { SectionCard } from '@/components/ui/SectionCard'
import { StatusPill } from '@/components/ui/StatusPill'
import { BarRow } from '@/components/ui/BarRow'
import { SALES_METRICS, SALE_RECORDS, REVENUE_CATEGORIES } from '@/data'

export function SalesPage() {
  return (
    <div className="p-6 page-enter">
      <MetricGrid cols={4}>
        {SALES_METRICS.map((m) => (
          <MetricCard key={m.label} {...m} />
        ))}
      </MetricGrid>

      <div className="grid grid-cols-2 gap-4">
        <SectionCard title="Recent Sales">
          <div className="grid grid-cols-[1fr_80px_60px] gap-2 text-[10px] text-gray-400 font-semibold uppercase tracking-wide pb-2 border-b border-gray-100 mb-1">
            <span>Description</span><span>Amount</span><span>Status</span>
          </div>
          {SALE_RECORDS.map((s) => (
            <div key={s.id} className="grid grid-cols-[1fr_80px_60px] gap-2 items-center py-2.5 border-b border-gray-50 last:border-0">
              <div>
                <p className="text-[13px] text-gray-800">{s.description}</p>
                <p className="text-[11px] text-gray-400">{s.buyer} · {s.date}</p>
              </div>
              <span className="text-[13px] font-semibold text-gray-800">${s.amount.toLocaleString()}</span>
              <StatusPill status={s.status} />
            </div>
          ))}
        </SectionCard>

        <SectionCard title="Revenue by Category">
          {REVENUE_CATEGORIES.map((c) => (
            <BarRow
              key={c.label}
              label={c.label}
              pct={c.pct}
              value={`$${c.amount.toLocaleString()}`}
              color={c.color}
            />
          ))}
        </SectionCard>
      </div>
    </div>
  )
}
