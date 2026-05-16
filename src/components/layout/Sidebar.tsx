import {
  LayoutDashboard, Sprout, TrendingUp, Receipt, Package,
  Users, Map, Heart, CloudSun, Bug, Bell,
  FileBarChart, Sparkles, Store, LucideIcon
} from 'lucide-react'
import clsx from 'clsx'
import type { PageKey } from '@/types'
import { NAV_ITEMS } from '@/data'

const ICON_MAP: Record<string, LucideIcon> = {
  LayoutDashboard, Sprout, TrendingUp, Receipt, Package,
  Users, Map, Heart, CloudSun, Bug, Bell,
  FileBarChart, Sparkles, Store,
}

interface Props {
  active: PageKey
  onNavigate: (key: PageKey) => void
}

export function Sidebar({ active, onNavigate }: Props) {
  let lastSection = ''

  return (
    <aside
      className="sidebar-scroll flex flex-col overflow-y-auto"
      style={{
        width: 210,
        minWidth: 210,
        background: 'var(--sidebar-bg)',
        height: '100%',
      }}
    >
      {/* Logo */}
      <div className="flex items-center gap-2 px-4 pt-5 pb-4">
        <Sprout size={22} style={{ color: 'var(--sidebar-accent)' }} />
        <span
          className="text-[16px] font-semibold tracking-tight"
          style={{ color: 'var(--sidebar-accent)', fontFamily: "'DM Serif Display', serif" }}
        >
          GororaFarms
        </span>
      </div>

      <nav className="flex flex-col gap-0.5 px-2 pb-6">
        {NAV_ITEMS.map((item) => {
          const Icon = ICON_MAP[item.icon]
          const isActive = active === item.key

          const showSection = item.section && item.section !== lastSection
          if (item.section) lastSection = item.section

          return (
            <div key={item.key}>
              {showSection && (
                <p
                  className="px-3 pt-4 pb-1 text-[10px] font-semibold uppercase tracking-widest"
                  style={{ color: 'var(--sidebar-section)' }}
                >
                  {item.section}
                </p>
              )}
              <button
                onClick={() => onNavigate(item.key)}
                className={clsx(
                  'w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-[13px] font-medium transition-all duration-150 cursor-pointer border-0 outline-none text-left',
                  isActive
                    ? 'text-[#c8e86a]'
                    : 'hover:bg-white/5'
                )}
                style={{
                  background: isActive ? 'var(--sidebar-active)' : 'transparent',
                  color: isActive ? 'var(--sidebar-accent)' : 'var(--sidebar-text)',
                }}
              >
                {Icon && <Icon size={16} />}
                <span className="flex-1">{item.label}</span>
                {item.badge && (
                  <span className="text-[10px] bg-red-100 text-red-700 px-1.5 py-0.5 rounded-full font-semibold">
                    {item.badge}
                  </span>
                )}
              </button>
            </div>
          )
        })}
      </nav>
    </aside>
  )
}
