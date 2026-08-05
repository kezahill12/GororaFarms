# GororaFarms — Farm & Cattle Management System

A full-featured farm management dashboard built with **React 18 + TypeScript + Tailwind CSS + Recharts**.

> 📐 **New to this repo?** Read [`ARCHITECTURE.md`](./ARCHITECTURE.md) first — it explains how navigation, data flow, and component layers actually work, plus a checklist for adding new pages.

**Backend repo:** _add link here once created_ (Spring Boot 3 + PostgreSQL + JWT — see its `docs/API.md` for the endpoint contract this frontend will consume)

---

## Project Structure

```
GororaFarms/
├── index.html
├── package.json
├── vite.config.ts
├── tsconfig.json
├── tailwind.config.js
├── postcss.config.js
└── src/
    ├── main.tsx                  ← App entry point
    ├── App.tsx                   ← Root layout + page router
    ├── index.css                 ← Global styles & Tailwind imports
    │
    ├── types/
    │   └── index.ts              ← All TypeScript types & interfaces
    │
    ├── data/
    │   └── index.ts              ← All mock data (replace with API calls)
    │
    ├── hooks/
    │   └── useNavigation.ts      ← Navigation state hook
    │
    ├── utils/
    │   └── formatters.ts         ← Currency, number formatters
    │
    └── components/
        ├── layout/
        │   ├── Sidebar.tsx        ← Left navigation sidebar
        │   └── Topbar.tsx         ← Top header bar
        │
        ├── ui/                    ← Reusable UI primitives
        │   ├── MetricCard.tsx
        │   ├── MetricGrid.tsx
        │   ├── SectionCard.tsx
        │   ├── StatusPill.tsx
        │   ├── BarRow.tsx
        │   └── Avatar.tsx
        │
        └── pages/                 ← One file per page/feature
            ├── DashboardPage.tsx
            ├── HarvestsPage.tsx
            ├── SalesPage.tsx
            ├── ExpensesPage.tsx
            ├── InventoryPage.tsx
            ├── WorkersPage.tsx
            ├── LandPage.tsx
            ├── CattlePage.tsx
            ├── WeatherPage.tsx
            ├── DiseasesPage.tsx
            ├── AlertsPage.tsx
            ├── ReportsPage.tsx
            ├── AIInsightsPage.tsx
            └── BuyersPage.tsx
```

---

## Getting Started

### 1. Install dependencies
```bash
npm install
```

### 2. Start development server
```bash
npm run dev
```

### 3. Build for production
```bash
npm run build
```

---

## Features

| Page | Description |
|------|-------------|
| Dashboard | Overview: harvest, revenue, cattle health, weather, alerts, milk chart |
| Harvests | Yield records by crop and plot with status |
| Sales | Revenue tracking, buyer breakdown, payment status |
| Expenses | Cost categories, pie chart, profit margin |
| Inventory | Feed, medicine, inputs stock with low/critical alerts |
| Workers | Staff directory, duty status, payroll summary |
| Land & Plots | Plot list with soil pH, area, crop status |
| Cattle | Herd register, health status, milk production chart |
| Weather | 7-day forecast with rain alerts |
| Diseases | FMD and other disease reports with action plans |
| Alerts | Prioritised alerts by severity |
| Reports | Monthly summary + downloadable report files |
| AI Insights | Smart farm advisor with contextual recommendations |
| Buyers | Buyer contacts, contracts, monthly revenue |

---

## Connecting to a Real Backend

All mock data lives in `src/data/index.ts`. To connect to an API:

1. Replace each exported constant with a React Query / SWR hook
2. Update types in `src/types/index.ts` to match your API response shapes
3. Add environment variables for API base URL in `.env`

Example:
```ts
// Before (mock):
export const HARVEST_RECORDS = [...]

// After (API):
export function useHarvestRecords() {
  return useQuery(['harvests'], () => fetch('/api/harvests').then(r => r.json()))
}
```
