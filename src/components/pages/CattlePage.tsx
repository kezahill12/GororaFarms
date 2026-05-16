import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts'
import { MetricCard } from '@/components/ui/MetricCard'
import { MetricGrid } from '@/components/ui/MetricGrid'
import { SectionCard } from '@/components/ui/SectionCard'
import { StatusPill } from '@/components/ui/StatusPill'
import { CATTLE_METRICS, CATTLE_LIST, MILK_WEEK_DATA } from '@/data'

export function CattlePage() {
  return (
    <div className="p-6 page-enter">
      <MetricGrid cols={4}>
        {CATTLE_METRICS.map((m) => (
          <MetricCard key={m.label} {...m} />
        ))}
      </MetricGrid>

      <div className="grid grid-cols-2 gap-4">
        <SectionCard title="Cattle Register">
          <div className="grid grid-cols-[44px_1fr_72px_48px_96px_84px] gap-2 text-[10px] text-gray-400 font-semibold uppercase tracking-wide pb-2 border-b border-gray-100 mb-1">
            <span>Tag</span><span>Name</span><span>Breed</span><span>Age</span><span>Production</span><span>Health</span>
          </div>
          {CATTLE_LIST.map((c) => (
            <div key={c.id} className="grid grid-cols-[44px_1fr_72px_48px_96px_84px] gap-2 items-center py-2.5 border-b border-gray-50 last:border-0">
              <span className="text-[11px] text-gray-400">{c.tag}</span>
              <div className="flex items-center gap-1.5">
                <span>{c.emoji}</span>
                <span className="text-[13px] text-gray-800 font-medium">{c.name}</span>
              </div>
              <span className="text-[12px] text-gray-400">{c.breed}</span>
              <span className="text-[12px] text-gray-400">{c.ageYears}y</span>
              <span className="text-[12px] text-gray-600">{c.production}</span>
              <StatusPill status={c.health} />
            </div>
          ))}
        </SectionCard>

        <SectionCard title="Weekly Milk Production (L)">
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={MILK_WEEK_DATA} barSize={18}>
              <Bar dataKey="value" fill="#16a34a" radius={[4, 4, 0, 0]} />
              <XAxis dataKey="name" tick={{ fontSize: 11, fill: '#9ca3af' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 10, fill: '#9ca3af' }} axisLine={false} tickLine={false} width={36} />
              <Tooltip
                contentStyle={{ fontSize: 11, borderRadius: 6, border: '1px solid #e5e7eb', padding: '4px 10px' }}
                formatter={(v: number) => [`${v} L`, 'Milk']}
              />
            </BarChart>
          </ResponsiveContainer>
          <div className="flex justify-between text-[11px] text-gray-400 mt-2">
            <span>Total this week</span>
            <span className="font-semibold text-gray-700">
              {MILK_WEEK_DATA.reduce((s, d) => s + d.value, 0).toLocaleString()} L
            </span>
          </div>
        </SectionCard>
      </div>
    </div>
  )
}
