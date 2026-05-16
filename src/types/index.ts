// ─── Navigation ────────────────────────────────────────────────────────────────
export type PageKey =
  | 'dashboard'
  | 'harvests'
  | 'sales'
  | 'expenses'
  | 'inventory'
  | 'workers'
  | 'land'
  | 'cattle'
  | 'weather'
  | 'diseases'
  | 'alerts'
  | 'reports'
  | 'ai'
  | 'buyers'

export interface NavItem {
  key: PageKey
  label: string
  icon: string
  badge?: number
  section?: string
}

// ─── Status Pills ───────────────────────────────────────────────────────────────
export type StatusVariant =
  | 'healthy'
  | 'sick'
  | 'checkup'
  | 'done'
  | 'pending'
  | 'critical'
  | 'active'
  | 'watch'
  | 'resolved'
  | 'contract'
  | 'idle'
  | 'grazing'
  | 'growing'
  | 'harvested'
  | 'ok'
  | 'low'
  | 'on-duty'
  | 'leave'
  | 'paid'
  | 'high'
  | 'medium'

// ─── Metric Cards ───────────────────────────────────────────────────────────────
export interface MetricCard {
  label: string
  value: string
  sub: string
  trend?: 'up' | 'down' | 'neutral'
  icon?: string
  iconBg?: string
  iconColor?: string
}

// ─── Harvests ───────────────────────────────────────────────────────────────────
export interface HarvestRecord {
  id: string
  crop: string
  emoji: string
  plot: string
  yieldKg: number | null
  date: string
  status: StatusVariant
}

// ─── Sales ──────────────────────────────────────────────────────────────────────
export interface SaleRecord {
  id: string
  description: string
  buyer: string
  date: string
  amount: number
  status: 'paid' | 'pending'
}

export interface RevenueCategory {
  label: string
  amount: number
  color: string
  pct: number
}

// ─── Expenses ───────────────────────────────────────────────────────────────────
export interface ExpenseCategory {
  label: string
  amount: number
  color: string
  pct: number
}

// ─── Inventory ──────────────────────────────────────────────────────────────────
export interface InventoryItem {
  id: string
  name: string
  category: string
  quantity: string
  status: 'ok' | 'low' | 'critical'
}

// ─── Workers ────────────────────────────────────────────────────────────────────
export interface Worker {
  id: string
  name: string
  initials: string
  role: string
  type: 'Full-time' | 'Part-time' | 'Seasonal'
  status: 'on-duty' | 'leave'
  avatarBg: string
  avatarColor: string
}

// ─── Land & Plots ───────────────────────────────────────────────────────────────
export interface LandPlot {
  id: string
  plotId: string
  crop: string
  areaHa: number
  soilPh: number
  status: 'harvested' | 'growing' | 'grazing' | 'idle'
}

// ─── Cattle ─────────────────────────────────────────────────────────────────────
export type CattleType = 'dairy' | 'beef'

export interface Cattle {
  id: string
  tag: string
  name: string
  breed: string
  ageYears: number
  type: CattleType
  production: string
  health: 'healthy' | 'sick' | 'checkup'
  emoji: string
}

// ─── Weather ────────────────────────────────────────────────────────────────────
export interface WeatherDay {
  day: string
  emoji: string
  tempC: number
  rainMm: number
  alert?: boolean
}

export interface CurrentWeather {
  tempC: number
  condition: string
  emoji: string
  location: string
  humidity: number
  windKmh: number
  rainForecastDay: string
}

// ─── Diseases ───────────────────────────────────────────────────────────────────
export interface DiseaseReport {
  id: string
  name: string
  zone: string
  reportedDate: string
  affectedAnimals: string[]
  status: 'active' | 'watch' | 'resolved'
  action: string
}

// ─── Alerts ─────────────────────────────────────────────────────────────────────
export type AlertSeverity = 'high' | 'medium' | 'low'
export type AlertCategory = 'disease' | 'animal' | 'weather' | 'inventory'

export interface Alert {
  id: string
  title: string
  description: string
  timeAgo: string
  severity: AlertSeverity
  category: AlertCategory
}

// ─── Reports ────────────────────────────────────────────────────────────────────
export interface ReportFile {
  id: string
  name: string
  period: string
  type: 'PDF' | 'CSV'
}

// ─── Buyers ─────────────────────────────────────────────────────────────────────
export interface Buyer {
  id: string
  name: string
  initials: string
  category: string
  monthlyRevenue: number
  status: 'contract' | 'active' | 'pending'
  avatarBg: string
  avatarColor: string
}

// ─── Chart helpers ──────────────────────────────────────────────────────────────
export interface ChartDataPoint {
  name: string
  value: number
}
