import type {
  NavItem,
  HarvestRecord,
  SaleRecord,
  RevenueCategory,
  ExpenseCategory,
  InventoryItem,
  Worker,
  LandPlot,
  Cattle,
  WeatherDay,
  CurrentWeather,
  DiseaseReport,
  Alert,
  ReportFile,
  Buyer,
  ChartDataPoint,
  MetricCard,
} from '@/types'

// ─── Navigation ─────────────────────────────────────────────────────────────────
export const NAV_ITEMS: NavItem[] = [
  { key: 'dashboard', label: 'Dashboard',    icon: 'LayoutDashboard', section: '' },
  { key: 'harvests',  label: 'Harvests',     icon: 'Sprout',          section: 'Operations' },
  { key: 'sales',     label: 'Sales',        icon: 'TrendingUp',      section: '' },
  { key: 'expenses',  label: 'Expenses',     icon: 'Receipt',         section: '' },
  { key: 'inventory', label: 'Inventory',    icon: 'Package',         section: '' },
  { key: 'workers',   label: 'Workers',      icon: 'Users',           section: 'Resources' },
  { key: 'land',      label: 'Land & Plots', icon: 'Map',             section: '' },
  { key: 'cattle',    label: 'Cattle',       icon: 'Heart',           section: '' },
  { key: 'weather',   label: 'Weather',      icon: 'CloudSun',        section: 'Monitor' },
  { key: 'diseases',  label: 'Diseases',     icon: 'Bug',             section: '' },
  { key: 'alerts',    label: 'Alerts',       icon: 'Bell',            section: '', badge: 3 },
  { key: 'reports',   label: 'Reports',      icon: 'FileBarChart',    section: 'Insights' },
  { key: 'ai',        label: 'AI Insights',  icon: 'Sparkles',        section: '' },
  { key: 'buyers',    label: 'Buyers',       icon: 'Store',           section: '' },
]

// ─── Dashboard Metrics ──────────────────────────────────────────────────────────
export const DASHBOARD_METRICS: MetricCard[] = [
  { label: 'Total Harvest (kg)', value: '12,480', sub: '+8% this month',      trend: 'up',      iconBg: '#dcfce7', iconColor: '#16a34a' },
  { label: 'Revenue (USD)',      value: '$28,350', sub: '+12% vs last month', trend: 'up',      iconBg: '#dbeafe', iconColor: '#1d4ed8' },
  { label: 'Cattle Count',       value: '84',      sub: '62 dairy · 22 beef', trend: 'neutral', iconBg: '#fef3c7', iconColor: '#d97706' },
  { label: 'Active Alerts',      value: '3',       sub: '2 disease · 1 weather', trend: 'down', iconBg: '#fee2e2', iconColor: '#dc2626' },
]

export const MILK_WEEK_DATA: ChartDataPoint[] = [
  { name: 'Mon', value: 1050 },
  { name: 'Tue', value: 1120 },
  { name: 'Wed', value: 980  },
  { name: 'Thu', value: 1200 },
  { name: 'Fri', value: 1080 },
  { name: 'Sat', value: 1190 },
  { name: 'Sun', value: 1240 },
]

// ─── Harvests ───────────────────────────────────────────────────────────────────
export const HARVEST_METRICS: MetricCard[] = [
  { label: 'Total Yield',      value: '12,480 kg', sub: 'Season on track',   trend: 'up'      },
  { label: 'Plots Harvested',  value: '7 / 12',    sub: '5 remaining',       trend: 'neutral' },
  { label: 'Avg Yield/Ha',     value: '1,248 kg',  sub: 'Above average',     trend: 'up'      },
  { label: 'Next Harvest',     value: 'Jun 3',     sub: 'Plot A-3 · Wheat',  trend: 'neutral' },
]

export const HARVEST_RECORDS: HarvestRecord[] = [
  { id: 'h1', crop: 'Maize',    emoji: '🌽', plot: 'Plot A-1', yieldKg: 4100, date: 'May 10', status: 'done'    },
  { id: 'h2', crop: 'Wheat',    emoji: '🌾', plot: 'Plot B-2', yieldKg: 3250, date: 'May 8',  status: 'done'    },
  { id: 'h3', crop: 'Soybeans', emoji: '🌱', plot: 'Plot C-1', yieldKg: 2500, date: 'May 14', status: 'done'    },
  { id: 'h4', crop: 'Sorghum',  emoji: '🌿', plot: 'Plot A-3', yieldKg: null, date: 'Jun 3',  status: 'pending' },
  { id: 'h5', crop: 'Potatoes', emoji: '🥔', plot: 'Plot D-1', yieldKg: 980,  date: 'May 12', status: 'done'    },
]

export const HARVEST_BAR_DATA: Array<{ label: string; kg: number; pct: number; color: string }> = [
  { label: 'Maize',    kg: 4100, pct: 82, color: '#16a34a' },
  { label: 'Wheat',    kg: 3250, pct: 65, color: '#84cc16' },
  { label: 'Soybeans', kg: 2500, pct: 50, color: '#22c55e' },
  { label: 'Sorghum',  kg: 1650, pct: 33, color: '#86efac' },
  { label: 'Potatoes', kg: 980,  pct: 20, color: '#bbf7d0' },
]

// ─── Sales ──────────────────────────────────────────────────────────────────────
export const SALES_METRICS: MetricCard[] = [
  { label: 'This Month',       value: '$28,350', sub: '+12%',            trend: 'up'      },
  { label: 'Pending Payments', value: '$4,200',  sub: '3 invoices',      trend: 'down'    },
  { label: 'Top Buyer',        value: 'KiMart',  sub: '$9,100 this month', trend: 'up'    },
  { label: 'Milk Revenue',     value: '$6,820',  sub: '+5%',             trend: 'up'      },
]

export const SALE_RECORDS: SaleRecord[] = [
  { id: 's1', description: 'Maize — 800 kg',       buyer: 'KiMart',    date: 'May 14', amount: 960,   status: 'paid'    },
  { id: 's2', description: 'Wheat — 500 kg',       buyer: 'AgriCo',   date: 'May 13', amount: 700,   status: 'pending' },
  { id: 's3', description: 'Milk — 420 L',         buyer: 'Dairy Hub', date: 'May 12', amount: 294,   status: 'paid'    },
  { id: 's4', description: 'Beef cattle — 2 head', buyer: 'LocalMeat', date: 'May 10', amount: 2400,  status: 'paid'    },
]

export const REVENUE_CATEGORIES: RevenueCategory[] = [
  { label: 'Grain crops', amount: 14200, pct: 78, color: '#16a34a' },
  { label: 'Dairy',       amount: 6820,  pct: 38, color: '#1d4ed8' },
  { label: 'Beef',        amount: 5200,  pct: 28, color: '#d97706' },
  { label: 'Other',       amount: 2130,  pct: 12, color: '#a855f7' },
]

// ─── Expenses ───────────────────────────────────────────────────────────────────
export const EXPENSE_METRICS: MetricCard[] = [
  { label: 'Total Expenses', value: '$11,240', sub: '+4% vs last month', trend: 'down'    },
  { label: 'Feed Costs',     value: '$4,800',  sub: 'Largest category',   trend: 'neutral' },
  { label: 'Labour',         value: '$3,200',  sub: '8 workers',          trend: 'neutral' },
  { label: 'Net Profit',     value: '$17,110', sub: 'Margin 60%',         trend: 'up'      },
]

export const EXPENSE_CATEGORIES: ExpenseCategory[] = [
  { label: 'Animal feed', amount: 4800, pct: 85, color: '#d97706' },
  { label: 'Labour',      amount: 3200, pct: 57, color: '#1d4ed8' },
  { label: 'Fertilizers', amount: 1400, pct: 40, color: '#16a34a' },
  { label: 'Veterinary',  amount: 920,  pct: 25, color: '#dc2626' },
  { label: 'Equipment',   amount: 920,  pct: 14, color: '#7c3aed' },
]

// ─── Inventory ──────────────────────────────────────────────────────────────────
export const INVENTORY_METRICS: MetricCard[] = [
  { label: 'Total Items',   value: '156',     sub: 'Across 8 categories', trend: 'neutral' },
  { label: 'Low Stock',     value: '4',       sub: 'Needs restocking',    trend: 'down'    },
  { label: 'Feed Stock',    value: '2,400 kg',sub: '~20 days left',       trend: 'neutral' },
  { label: 'Medicines',     value: '28',      sub: 'Adequate',            trend: 'up'      },
]

export const INVENTORY_ITEMS: InventoryItem[] = [
  { id: 'i1', name: 'Maize feed',             category: 'Feed',     quantity: '1,200 kg',  status: 'ok'       },
  { id: 'i2', name: 'NPK Fertilizer',         category: 'Inputs',   quantity: '80 bags',   status: 'low'      },
  { id: 'i3', name: 'Foot & Mouth Vaccine',   category: 'Medicine', quantity: '40 doses',  status: 'ok'       },
  { id: 'i4', name: 'Silage bales',           category: 'Feed',     quantity: '12 bales',  status: 'critical' },
  { id: 'i5', name: 'Pesticide spray',        category: 'Inputs',   quantity: '30 L',      status: 'ok'       },
  { id: 'i6', name: 'Tractor diesel',         category: 'Fuel',     quantity: '200 L',     status: 'low'      },
]

// ─── Workers ────────────────────────────────────────────────────────────────────
export const WORKER_METRICS: MetricCard[] = [
  { label: 'Total Workers',     value: '8',      sub: 'Full-time & seasonal', trend: 'neutral' },
  { label: 'On Duty Today',     value: '6',      sub: '2 on leave',           trend: 'up'      },
  { label: 'Monthly Payroll',   value: '$3,200', sub: 'Due May 31',           trend: 'neutral' },
  { label: 'Tasks Completed',   value: '24',     sub: 'This week',            trend: 'up'      },
]

export const WORKERS: Worker[] = [
  { id: 'w1', name: 'Jean Mugisha',    initials: 'JM', role: 'Farm Manager',   type: 'Full-time', status: 'on-duty', avatarBg: '#dcfce7', avatarColor: '#166534' },
  { id: 'w2', name: 'Alice Mutesi',   initials: 'AM', role: 'Dairy Worker',   type: 'Full-time', status: 'on-duty', avatarBg: '#dbeafe', avatarColor: '#1e40af' },
  { id: 'w3', name: 'Paul Kamanzi',   initials: 'PK', role: 'Field Worker',   type: 'Seasonal',  status: 'leave',   avatarBg: '#fef3c7', avatarColor: '#92400e' },
  { id: 'w4', name: 'Christine Nkusi',initials: 'CN', role: 'Vet Assistant',  type: 'Part-time', status: 'on-duty', avatarBg: '#f3e8ff', avatarColor: '#6b21a8' },
  { id: 'w5', name: 'Emmanuel Habib', initials: 'EH', role: 'Field Worker',   type: 'Seasonal',  status: 'on-duty', avatarBg: '#fff7ed', avatarColor: '#9a3412' },
  { id: 'w6', name: 'Marie Uwase',    initials: 'MU', role: 'Dairy Worker',   type: 'Full-time', status: 'on-duty', avatarBg: '#fce7f3', avatarColor: '#9d174d' },
]

// ─── Land & Plots ───────────────────────────────────────────────────────────────
export const LAND_METRICS: MetricCard[] = [
  { label: 'Total Area',      value: '10 Ha',  sub: '12 plots total',  trend: 'neutral' },
  { label: 'Active Plots',    value: '9',      sub: '3 in harvest',    trend: 'up'      },
  { label: 'Idle Land',       value: '1.2 Ha', sub: 'Plot D-3',        trend: 'neutral' },
  { label: 'Soil Health Avg', value: '7.4/10', sub: 'Good condition',  trend: 'up'      },
]

export const LAND_PLOTS: LandPlot[] = [
  { id: 'p1', plotId: 'A-1', crop: 'Maize',           areaHa: 1.2, soilPh: 6.8, status: 'harvested' },
  { id: 'p2', plotId: 'A-3', crop: 'Wheat',           areaHa: 0.8, soilPh: 7.1, status: 'growing'   },
  { id: 'p3', plotId: 'B-1', crop: 'Pasture (Cattle)',areaHa: 2.5, soilPh: 6.5, status: 'grazing'   },
  { id: 'p4', plotId: 'C-1', crop: 'Soybeans',        areaHa: 1.0, soilPh: 6.9, status: 'harvested' },
  { id: 'p5', plotId: 'D-1', crop: 'Potatoes',        areaHa: 0.7, soilPh: 7.3, status: 'harvested' },
  { id: 'p6', plotId: 'D-3', crop: '—',               areaHa: 1.2, soilPh: 5.9, status: 'idle'      },
]

// ─── Cattle ─────────────────────────────────────────────────────────────────────
export const CATTLE_METRICS: MetricCard[] = [
  { label: 'Total Cattle',         value: '84',    sub: 'Dairy + Beef',    trend: 'neutral' },
  { label: 'Milk Today (L)',        value: '1,240', sub: '+5% week',        trend: 'up'      },
  { label: 'Sick / Quarantined',   value: '2',     sub: 'Vet notified',    trend: 'down'    },
  { label: 'Due for Vaccination',  value: '11',    sub: 'This week',       trend: 'neutral' },
]

export const CATTLE_LIST: Cattle[] = [
  { id: 'c1', tag: '#104', name: 'Bessie', breed: 'Holstein', ageYears: 4, type: 'dairy', production: '18 L/day',    health: 'healthy', emoji: '🐄' },
  { id: 'c2', tag: '#89',  name: 'Daisy',  breed: 'Jersey',   ageYears: 3, type: 'dairy', production: '14 L/day',    health: 'checkup', emoji: '🐄' },
  { id: 'c3', tag: '#71',  name: 'Lola',   breed: 'Friesian', ageYears: 2, type: 'dairy', production: '16 L/day',    health: 'sick',    emoji: '🐄' },
  { id: 'c4', tag: '#12',  name: 'Bruno',  breed: 'Angus',    ageYears: 5, type: 'beef',  production: '480 kg beef', health: 'healthy', emoji: '🐂' },
  { id: 'c5', tag: '#56',  name: 'Molly',  breed: 'Ayrshire', ageYears: 3, type: 'dairy', production: '15 L/day',    health: 'healthy', emoji: '🐄' },
  { id: 'c6', tag: '#33',  name: 'Rex',    breed: 'Hereford', ageYears: 4, type: 'beef',  production: '510 kg beef', health: 'healthy', emoji: '🐂' },
]

// ─── Weather ────────────────────────────────────────────────────────────────────
export const CURRENT_WEATHER: CurrentWeather = {
  tempC: 24,
  condition: 'Sunny',
  emoji: '☀️',
  location: 'Kigali',
  humidity: 62,
  windKmh: 12,
  rainForecastDay: 'Tuesday',
}

export const WEATHER_METRICS: MetricCard[] = [
  { label: 'Today',         value: '24°C',    sub: '☀️ Sunny',      trend: 'up'      },
  { label: 'Humidity',      value: '62%',     sub: 'Moderate',       trend: 'neutral' },
  { label: 'Wind Speed',    value: '12 km/h', sub: 'Light breeze',   trend: 'neutral' },
  { label: 'Rain Forecast', value: 'Tuesday', sub: '⚠️ Heavy rain',  trend: 'down'    },
]

export const WEATHER_FORECAST: WeatherDay[] = [
  { day: 'Today', emoji: '☀️', tempC: 24, rainMm: 0  },
  { day: 'Mon',   emoji: '🌤', tempC: 23, rainMm: 2  },
  { day: 'Tue',   emoji: '🌧', tempC: 19, rainMm: 28, alert: true },
  { day: 'Wed',   emoji: '⛅', tempC: 21, rainMm: 5  },
  { day: 'Thu',   emoji: '☀️', tempC: 26, rainMm: 0  },
  { day: 'Fri',   emoji: '🌤', tempC: 25, rainMm: 1  },
  { day: 'Sat',   emoji: '🌦', tempC: 22, rainMm: 10 },
]

// ─── Diseases ───────────────────────────────────────────────────────────────────
export const DISEASE_METRICS: MetricCard[] = [
  { label: 'Active Cases',           value: '2',  sub: 'Under treatment',      trend: 'down'    },
  { label: 'Quarantined',            value: '1',  sub: 'Cattle isolated',      trend: 'down'    },
  { label: 'Vaccinated This Month',  value: '34', sub: 'Cattle covered',       trend: 'up'      },
  { label: 'Crop Diseases',          value: '0',  sub: 'All plots clear',      trend: 'up'      },
]

export const DISEASE_REPORTS: DiseaseReport[] = [
  {
    id: 'd1',
    name: 'Foot-and-Mouth Disease',
    zone: 'Zone B Pasture',
    reportedDate: 'May 14, 2026',
    affectedAnimals: ['Lola #71'],
    status: 'active',
    action: 'Vet visit scheduled May 17 · Isolate affected animals immediately',
  },
  {
    id: 'd2',
    name: 'Lumpy Skin Disease',
    zone: 'Nearby farm — monitoring',
    reportedDate: 'May 15, 2026',
    affectedAnimals: [],
    status: 'watch',
    action: 'Preventive vaccination underway for all cattle',
  },
]

// ─── Alerts ─────────────────────────────────────────────────────────────────────
export const ALERTS: Alert[] = [
  { id: 'a1', title: 'Foot-and-Mouth risk in Zone B',     description: 'Isolate affected animals · Call vet immediately',    timeAgo: '2 hours ago', severity: 'high',   category: 'disease'   },
  { id: 'a2', title: 'Lola #71 showing high fever (40.2°C)', description: 'Administer antipyretic · Monitor milk production', timeAgo: '5 hours ago', severity: 'high',   category: 'animal'    },
  { id: 'a3', title: 'Heavy rain forecast on Tuesday (28mm)', description: 'Postpone spraying · Move hay bales to storage',  timeAgo: 'Today',       severity: 'medium', category: 'weather'   },
]

// ─── Reports ────────────────────────────────────────────────────────────────────
export const REPORT_FILES: ReportFile[] = [
  { id: 'r1', name: 'Harvest Report',      period: 'May 2026',  type: 'PDF' },
  { id: 'r2', name: 'Financial Summary',   period: 'Q1 2026',   type: 'PDF' },
  { id: 'r3', name: 'Cattle Health Report',period: 'May 2026',  type: 'PDF' },
  { id: 'r4', name: 'Expense Breakdown',   period: 'May 2026',  type: 'CSV' },
]

export const REPORT_SUMMARY: Array<{ label: string; value: string; pct: number; color: string }> = [
  { label: 'Revenue',    value: '$28,350',  pct: 90, color: '#16a34a' },
  { label: 'Expenses',   value: '$11,240',  pct: 40, color: '#dc2626' },
  { label: 'Net Profit', value: '$17,110',  pct: 60, color: '#1d4ed8' },
  { label: 'Harvest',    value: '12,480 kg',pct: 75, color: '#84cc16' },
]

// ─── Buyers ─────────────────────────────────────────────────────────────────────
export const BUYER_METRICS: MetricCard[] = [
  { label: 'Total Buyers',    value: '12',     sub: 'Active contacts',   trend: 'neutral' },
  { label: 'Top Buyer',       value: 'KiMart', sub: '$9,100 / month',    trend: 'up'      },
  { label: 'Pending Orders',  value: '3',      sub: 'Awaiting confirm',  trend: 'neutral' },
  { label: 'Contracts Active',value: '5',      sub: 'Long-term',         trend: 'up'      },
]

export const BUYERS: Buyer[] = [
  { id: 'b1', name: 'KiMart Ltd',           initials: 'KM', category: 'Grains · Maize · Wheat',   monthlyRevenue: 9100, status: 'contract', avatarBg: '#dcfce7', avatarColor: '#166534' },
  { id: 'b2', name: 'Dairy Hub Rwanda',     initials: 'DH', category: 'Milk — Daily pickup',       monthlyRevenue: 6820, status: 'contract', avatarBg: '#dbeafe', avatarColor: '#1e40af' },
  { id: 'b3', name: 'AgriCo Exports',       initials: 'AC', category: 'Soybeans · Export grade',  monthlyRevenue: 4200, status: 'pending',  avatarBg: '#fef3c7', avatarColor: '#92400e' },
  { id: 'b4', name: 'LocalMeat Processors', initials: 'LM', category: 'Beef cattle — Seasonal',   monthlyRevenue: 2400, status: 'active',   avatarBg: '#fee2e2', avatarColor: '#991b1b' },
]
