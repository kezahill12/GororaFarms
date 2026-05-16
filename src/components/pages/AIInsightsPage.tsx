import { Sparkles } from 'lucide-react'
import { SectionCard } from '@/components/ui/SectionCard'

interface Suggestion {
  text: string
  prompt: string
}

const AI_SUGGESTIONS: Suggestion[] = [
  { text: 'Best crops for next season',    prompt: 'What crops should I plant next season based on my soil data and climate?' },
  { text: 'How to increase milk yield',    prompt: 'How can I increase milk yield from my dairy cattle herd?' },
  { text: 'FMD prevention tips',           prompt: 'What is the best way to prevent foot-and-mouth disease in cattle?' },
  { text: 'Reduce feed costs',             prompt: 'How can I reduce animal feed costs without harming cattle health?' },
  { text: 'Improve soil pH for Sorghum',   prompt: 'How do I improve soil pH to grow sorghum in Plot A-3?' },
]

const AI_ANALYSIS = [
  {
    icon: '🐄',
    title: 'Lola #71 — Immediate action needed',
    body: 'Fever (40.2°C) combined with nearby FMD risk is high concern. Isolate immediately and schedule vet for May 17.',
    severity: 'high' as const,
  },
  {
    icon: '🌾',
    title: 'Silage stock running low',
    body: 'Current silage covers ~8 days at current herd size. Order before Tuesday\'s heavy rain disrupts delivery.',
    severity: 'medium' as const,
  },
  {
    icon: '📈',
    title: 'Revenue trend positive',
    body: 'Grain crop revenue up 12% this month. Consider expanding Plot B-2 with Wheat next season for higher margins.',
    severity: 'info' as const,
  },
]

const SEVERITY_STYLE = {
  high:   { bg: '#fee2e2', border: '#fca5a5', text: '#991b1b' },
  medium: { bg: '#fef3c7', border: '#fcd34d', text: '#92400e' },
  info:   { bg: '#f0fdf0', border: '#bbf7d0', text: '#166534' },
}

export function AIInsightsPage() {
  return (
    <div className="p-6 page-enter">
      <SectionCard title="AI Farm Advisor">
        {/* Analysis cards */}
        <div className="flex flex-col gap-3 mb-5">
          {AI_ANALYSIS.map((item, i) => {
            const style = SEVERITY_STYLE[item.severity]
            return (
              <div
                key={i}
                className="flex items-start gap-3 rounded-xl p-4"
                style={{ background: style.bg, border: `1px solid ${style.border}` }}
              >
                <span className="text-xl">{item.icon}</span>
                <div className="flex-1 min-w-0">
                  <p className="text-[13px] font-semibold mb-1" style={{ color: style.text }}>{item.title}</p>
                  <p className="text-[12px]" style={{ color: style.text, opacity: 0.85 }}>{item.body}</p>
                </div>
              </div>
            )
          })}
        </div>

        {/* Ask AI section */}
        <div className="border-t border-gray-100 pt-4">
          <div className="flex items-center gap-2 mb-3">
            <Sparkles size={14} className="text-purple-500" />
            <p className="text-[12px] font-semibold text-gray-600">Ask the AI advisor</p>
          </div>
          <div className="flex flex-wrap gap-2">
            {AI_SUGGESTIONS.map((s, i) => (
              <button
                key={i}
                className="text-[11px] font-medium text-purple-700 bg-purple-50 hover:bg-purple-100 border border-purple-100 px-3 py-1.5 rounded-full transition-colors cursor-pointer"
              >
                {s.text} ↗
              </button>
            ))}
          </div>
        </div>
      </SectionCard>
    </div>
  )
}
