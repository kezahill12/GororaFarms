import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend } from 'recharts'
import { MetricCard } from '@/components/ui/MetricCard'
import { MetricGrid } from '@/components/ui/MetricGrid'
import { SectionCard } from '@/components/ui/SectionCard'
import { BarRow } from '@/components/ui/BarRow'
import { EXPENSE_METRICS, EXPENSE_CATEGORIES } from '@/data'

export function ExpensesPage() {
  const pieData = EXPENSE_CATEGORIES.map((c) => ({ name: c.label, value: c.amount, color: c.color }))

  return (
    <div className="p-6 page-enter">
      <MetricGrid cols={4}>
        {EXPENSE_METRICS.map((m) => (
          <MetricCard key={m.label} {...m} />
        ))}
      </MetricGrid>

      <div className="grid grid-cols-2 gap-4">
        <SectionCard title="Expense Breakdown">
          {EXPENSE_CATEGORIES.map((c) => (
            <BarRow
              key={c.label}
              label={c.label}
              pct={c.pct}
              value={`$${c.amount.toLocaleString()}`}
              color={c.color}
            />
          ))}
        </SectionCard>

        <SectionCard title="Expense Distribution">
          <ResponsiveContainer width="100%" height={220}>
            <PieChart>
              <Pie data={pieData} cx="50%" cy="50%" innerRadius={55} outerRadius={85} paddingAngle={3} dataKey="value">
                {pieData.map((entry, i) => (
                  <Cell key={i} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip
                formatter={(v: number) => [`$${v.toLocaleString()}`, '']}
                contentStyle={{ fontSize: 11, borderRadius: 6, border: '1px solid #e5e7eb', padding: '4px 10px' }}
              />
              <Legend iconSize={10} iconType="circle" wrapperStyle={{ fontSize: 11 }} />
            </PieChart>
          </ResponsiveContainer>
        </SectionCard>
      </div>
    </div>
  )
}
