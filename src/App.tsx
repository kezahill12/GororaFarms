import { Sidebar } from '@/components/layout/Sidebar'
import { Topbar } from '@/components/layout/Topbar'
import { DashboardPage } from '@/components/pages/DashboardPage'
import { HarvestsPage } from '@/components/pages/HarvestsPage'
import { SalesPage } from '@/components/pages/SalesPage'
import { ExpensesPage } from '@/components/pages/ExpensesPage'
import { InventoryPage } from '@/components/pages/InventoryPage'
import { WorkersPage } from '@/components/pages/WorkersPage'
import { LandPage } from '@/components/pages/LandPage'
import { CattlePage } from '@/components/pages/CattlePage'
import { WeatherPage } from '@/components/pages/WeatherPage'
import { DiseasesPage } from '@/components/pages/DiseasesPage'
import { AlertsPage } from '@/components/pages/AlertsPage'
import { ReportsPage } from '@/components/pages/ReportsPage'
import { AIInsightsPage } from '@/components/pages/AIInsightsPage'
import { BuyersPage } from '@/components/pages/BuyersPage'
import { useNavigation } from '@/hooks/useNavigation'
import { ALERTS } from '@/data'
import type { PageKey } from '@/types'

function PageContent({ page, onNavigate }: { page: PageKey; onNavigate: (k: PageKey) => void }) {
  switch (page) {
    case 'dashboard': return <DashboardPage onNavigate={onNavigate} />
    case 'harvests':  return <HarvestsPage />
    case 'sales':     return <SalesPage />
    case 'expenses':  return <ExpensesPage />
    case 'inventory': return <InventoryPage />
    case 'workers':   return <WorkersPage />
    case 'land':      return <LandPage />
    case 'cattle':    return <CattlePage />
    case 'weather':   return <WeatherPage />
    case 'diseases':  return <DiseasesPage />
    case 'alerts':    return <AlertsPage />
    case 'reports':   return <ReportsPage />
    case 'ai':        return <AIInsightsPage />
    case 'buyers':    return <BuyersPage />
    default:          return <DashboardPage onNavigate={onNavigate} />
  }
}

export default function App() {
  const { activePage, navigate } = useNavigation('dashboard')
  const alertCount = ALERTS.filter((a) => a.severity === 'high').length

  return (
    <div className="flex h-screen overflow-hidden" style={{ background: '#f8faf8' }}>
      <Sidebar active={activePage} onNavigate={navigate} />

      <div className="flex flex-col flex-1 min-w-0 overflow-hidden">
        <Topbar page={activePage} alertCount={alertCount} />

        <main
          id="main-content"
          className="flex-1 overflow-y-auto"
          style={{ background: '#f4f7f4' }}
        >
          <PageContent key={activePage} page={activePage} onNavigate={navigate} />
        </main>
      </div>
    </div>
  )
}
