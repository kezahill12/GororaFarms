import { FileText, Download } from 'lucide-react'
import { SectionCard } from '@/components/ui/SectionCard'
import { BarRow } from '@/components/ui/BarRow'
import { REPORT_FILES, REPORT_SUMMARY } from '@/data'

export function ReportsPage() {
  return (
    <div className="p-6 page-enter">
      <div className="grid grid-cols-2 gap-4">
        <SectionCard title="Monthly Summary — May 2026">
          {REPORT_SUMMARY.map((s) => (
            <BarRow
              key={s.label}
              label={s.label}
              pct={s.pct}
              value={s.value}
              color={s.color}
            />
          ))}
          <div className="mt-4 pt-3 border-t border-gray-100 flex items-center justify-between text-[12px]">
            <span className="text-gray-400">Profit margin</span>
            <span className="font-semibold text-green-600">60%</span>
          </div>
        </SectionCard>

        <SectionCard title="Download Reports">
          {REPORT_FILES.map((r) => (
            <div key={r.id} className="flex items-center gap-3 py-3 border-b border-gray-50 last:border-0">
              <div className="w-8 h-8 bg-blue-50 rounded-lg flex items-center justify-center shrink-0">
                <FileText size={15} className="text-blue-600" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-[13px] font-medium text-gray-800">{r.name}</p>
                <p className="text-[11px] text-gray-400">{r.period}</p>
              </div>
              <button className="flex items-center gap-1.5 text-[11px] font-medium text-blue-600 bg-blue-50 hover:bg-blue-100 px-3 py-1.5 rounded-lg transition-colors cursor-pointer border-0">
                <Download size={12} /> {r.type}
              </button>
            </div>
          ))}
        </SectionCard>
      </div>
    </div>
  )
}
