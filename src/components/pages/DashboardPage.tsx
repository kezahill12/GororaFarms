import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts'
import { MetricCard } from '@/components/ui/MetricCard'
import { MetricGrid } from '@/components/ui/MetricGrid'
import { SectionCard } from '@/components/ui/SectionCard'
import { BarRow } from '@/components/ui/BarRow'
import { StatusPill } from '@/components/ui/StatusPill'
import {
  DASHBOARD_METRICS,
  HARVEST_BAR_DATA,
  CATTLE_LIST,
  ALERTS,
  CURRENT_WEATHER,
  WEATHER_FORECAST,
  MILK_WEEK_DATA,
} from '@/data'
import type { PageKey } from '@/types'

interface Props {
  onNavigate: (key: PageKey) => void
}

export function DashboardPage({ onNavigate }: Props) {
  return (
    <div className="p-6 page-enter">
      {/* Metrics */}
      <MetricGrid cols={4}>
        {DASHBOARD_METRICS.map((m) => (
          <MetricCard key={m.label} {...m} />
        ))}
      </MetricGrid>

      {/* Row 1: Harvest overview + Cattle health */}
      <div className="grid grid-cols-2 gap-4 mb-4">
        <SectionCard
          title="Harvest Overview"
          action={<button onClick={() => onNavigate('harvests')} className="cursor-pointer bg-transparent border-0 text-green-600 text-[11px] font-medium">View all →</button>}
        >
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

        <SectionCard
          title="Cattle Health Status"
          action={<button onClick={() => onNavigate('cattle')} className="cursor-pointer bg-transparent border-0 text-green-600 text-[11px] font-medium">Manage →</button>}
        >
          <div className="flex flex-col gap-0">
            {CATTLE_LIST.slice(0, 4).map((c) => (
              <div key={c.id} className="flex items-center gap-3 py-2 border-b border-gray-50 last:border-0">
                <div className="w-8 h-8 rounded-lg bg-green-50 flex items-center justify-center text-lg">{c.emoji}</div>
                <div className="flex-1 min-w-0">
                  <p className="text-[13px] font-medium text-gray-800">{c.name} {c.tag}</p>
                  <p className="text-[11px] text-gray-400">{c.breed} · {c.ageYears} yrs · {c.production}</p>
                </div>
                <StatusPill status={c.health} />
              </div>
            ))}
          </div>
        </SectionCard>
      </div>

      {/* Row 2: Weather + Alerts + Milk chart */}
      <div className="grid grid-cols-3 gap-4">
        <SectionCard title="Weather Today">
          <div className="text-center py-2 mb-3">
            <div className="text-4xl mb-1">{CURRENT_WEATHER.emoji}</div>
            <div className="text-2xl font-semibold text-gray-900">{CURRENT_WEATHER.tempC}°C</div>
            <div className="text-[12px] text-gray-400">{CURRENT_WEATHER.location} · {CURRENT_WEATHER.condition}</div>
          </div>
          <div className="flex gap-1.5">
            {WEATHER_FORECAST.slice(1, 5).map((d) => (
              <div key={d.day} className={`flex-1 bg-gray-50 rounded-lg p-2 text-center ${d.alert ? 'ring-1 ring-amber-400' : ''}`}>
                <div className="text-[10px] text-gray-400 mb-1">{d.day}</div>
                <div className="text-base">{d.emoji}</div>
                <div className="text-[12px] font-medium text-gray-700">{d.tempC}°</div>
              </div>
            ))}
          </div>
        </SectionCard>

        <SectionCard
          title="Active Alerts"
          action={<button onClick={() => onNavigate('alerts')} className="cursor-pointer bg-transparent border-0 text-green-600 text-[11px] font-medium">All →</button>}
        >
          <div className="flex flex-col gap-0">
            {ALERTS.map((a) => (
              <div key={a.id} className="flex items-start gap-2.5 py-2 border-b border-gray-50 last:border-0">
                <div
                  className="w-2 h-2 rounded-full mt-1.5 shrink-0"
                  style={{ background: a.severity === 'high' ? '#dc2626' : '#f59e0b' }}
                />
                <div className="flex-1 min-w-0">
                  <p className="text-[12px] text-gray-700 leading-snug">{a.title}</p>
                  <p className="text-[10px] text-gray-400 mt-0.5">{a.timeAgo}</p>
                </div>
              </div>
            ))}
          </div>
        </SectionCard>

        <SectionCard title="Milk Production (L)">
          <div className="flex items-baseline justify-between mb-3">
            <span className="text-2xl font-semibold text-gray-900">1,240</span>
            <span className="text-[11px] text-green-600">↑ +5% week</span>
          </div>
          <ResponsiveContainer width="100%" height={80}>
            <BarChart data={MILK_WEEK_DATA} barSize={10}>
              <Bar dataKey="value" fill="#16a34a" radius={[3, 3, 0, 0]} />
              <XAxis dataKey="name" tick={{ fontSize: 10, fill: '#9ca3af' }} axisLine={false} tickLine={false} />
              <Tooltip
                contentStyle={{ fontSize: 11, borderRadius: 6, border: '1px solid #e5e7eb', padding: '4px 10px' }}
                formatter={(v: number) => [`${v} L`, 'Milk']}
              />
            </BarChart>
          </ResponsiveContainer>
        </SectionCard>
      </div>
    </div>
  )
}
