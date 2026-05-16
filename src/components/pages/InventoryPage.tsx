import { MetricCard } from '@/components/ui/MetricCard'
import { MetricGrid } from '@/components/ui/MetricGrid'
import { SectionCard } from '@/components/ui/SectionCard'
import { StatusPill } from '@/components/ui/StatusPill'
import { INVENTORY_METRICS, INVENTORY_ITEMS } from '@/data'

export function InventoryPage() {
  return (
    <div className="p-6 page-enter">
      <MetricGrid cols={4}>
        {INVENTORY_METRICS.map((m) => (
          <MetricCard key={m.label} {...m} />
        ))}
      </MetricGrid>

      <SectionCard title="Inventory Items">
        <div className="grid grid-cols-[1fr_100px_100px_80px] gap-3 text-[10px] text-gray-400 font-semibold uppercase tracking-wide pb-2 border-b border-gray-100 mb-1">
          <span>Item</span><span>Category</span><span>Quantity</span><span>Status</span>
        </div>
        {INVENTORY_ITEMS.map((item) => (
          <div key={item.id} className="grid grid-cols-[1fr_100px_100px_80px] gap-3 items-center py-3 border-b border-gray-50 last:border-0">
            <span className="text-[13px] text-gray-800 font-medium">{item.name}</span>
            <span className="text-[12px] text-gray-400">{item.category}</span>
            <span className="text-[13px] text-gray-700">{item.quantity}</span>
            <StatusPill status={item.status} />
          </div>
        ))}
      </SectionCard>
    </div>
  )
}
