import { MetricCard } from '@/components/ui/MetricCard'
import { MetricGrid } from '@/components/ui/MetricGrid'
import { SectionCard } from '@/components/ui/SectionCard'
import { WEATHER_METRICS, WEATHER_FORECAST, CURRENT_WEATHER } from '@/data'

export function WeatherPage() {
  return (
    <div className="p-6 page-enter">
      <MetricGrid cols={4}>
        {WEATHER_METRICS.map((m) => (
          <MetricCard key={m.label} {...m} />
        ))}
      </MetricGrid>

      <SectionCard title={`7-Day Forecast — ${CURRENT_WEATHER.location}`}>
        <div className="flex gap-3 mb-4">
          {WEATHER_FORECAST.map((d) => (
            <div
              key={d.day}
              className={`flex-1 bg-gray-50 rounded-xl p-3 text-center ${d.alert ? 'ring-2 ring-amber-400 bg-amber-50' : ''}`}
            >
              <div className="text-[12px] text-gray-400 mb-1">{d.day}</div>
              <div className="text-2xl mb-1">{d.emoji}</div>
              <div className="text-[15px] font-semibold text-gray-800">{d.tempC}°C</div>
              <div className={`text-[10px] mt-1 ${d.alert ? 'text-amber-600 font-semibold' : 'text-gray-400'}`}>
                {d.rainMm > 0 ? `${d.rainMm}mm ${d.alert ? '⚠️' : ''}` : 'No rain'}
              </div>
            </div>
          ))}
        </div>
        <div className="flex items-start gap-3 p-3 bg-amber-50 border border-amber-100 rounded-xl text-[12px] text-amber-800">
          <span className="text-lg">⚠️</span>
          <span>Heavy rain on Tuesday — delay spraying and plan indoor cattle shelter. Move hay bales to dry storage.</span>
        </div>
      </SectionCard>
    </div>
  )
}
