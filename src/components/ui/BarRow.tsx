interface Props {
  label: string
  pct: number
  value: string
  color: string
}

export function BarRow({ label, pct, value, color }: Props) {
  return (
    <div className="flex items-center gap-3 mb-2">
      <span className="w-24 text-[11px] text-gray-400 truncate shrink-0">{label}</span>
      <div className="flex-1 h-1.5 bg-gray-100 rounded-full overflow-hidden">
        <div
          className="h-full rounded-full bar-animate"
          style={{ width: `${pct}%`, background: color }}
        />
      </div>
      <span className="w-16 text-right text-[11px] text-gray-500 shrink-0">{value}</span>
    </div>
  )
}
