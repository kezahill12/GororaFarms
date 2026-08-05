# Architecture

This document explains **how the app is actually wired together** — for anyone picking up this repo for the first time. It reflects the code as it exists today, not an idealized version of it.

---

## 1. High-Level Shape

```
main.tsx
  └─ App.tsx                 ← root layout, owns which page is active
      ├─ Sidebar              (left nav — triggers navigation)
      ├─ Topbar                (page title, alert count)
      └─ PageContent           (switch statement rendering the active page)
            └─ <XxxPage />      ← one component per feature area
                  └─ ui/*        (MetricCard, SectionCard, StatusPill, etc.)
                  └─ data/*       (mock constants, imported directly)
```

There is **no separate routing layer**. `react-router-dom` is listed in `package.json` but is not currently used anywhere in the app — navigation is handled entirely by local React state (see §2). Anyone adding real routes (e.g. for deep-linking to `/cattle`) will need to introduce `react-router-dom`'s `<BrowserRouter>` / `<Routes>` from scratch; it isn't half-wired already.

---

## 2. Navigation Model

`src/hooks/useNavigation.ts` holds a single piece of state: the active `PageKey` (a string union defined in `src/types/index.ts`, e.g. `'dashboard' | 'harvests' | 'sales' | ...`).

- `Sidebar` calls `onNavigate(key)` when a nav item is clicked.
- `App.tsx`'s `PageContent` is a `switch` on that key, rendering the matching page component.
- Adding a new page means: add the key to `PageKey`, add a `case` in `PageContent`, add a nav entry in `Sidebar`.

This is intentionally simple (no router, no URL sync) — good for a fast-moving prototype, but worth upgrading to real routes if deep-linking, browser back/forward, or shareable URLs become requirements.

---

## 3. Data Flow (Current: Mock Data)

Every page imports named constants directly from `src/data/index.ts` — e.g. `CATTLE_LIST`, `CATTLE_METRICS`, `HARVEST_RECORDS`. There is:

- **No global state manager** (no Redux/Zustand/Context for domain data)
- **No data-fetching library** (no React Query/SWR yet)
- **No loading or error states**, since nothing is actually fetched

Pages are effectively pure presentational components fed by static arrays. This is the main thing that changes once the backend (Spring Boot API) is wired in.

### Recommended path to real data
1. Introduce **TanStack Query** (React Query) as the data layer.
2. Create `src/api/` with one file per resource (`cattle.api.ts`, `harvests.api.ts`, ...), each wrapping `fetch`/`axios` calls to the backend (see `docs/API.md` in the backend repo, or the shared API doc).
3. Replace each mock constant with a hook, e.g.:
   ```ts
   // src/data/index.ts today:
   export const CATTLE_LIST: Cattle[] = [ ...static array... ]

   // becomes, in src/hooks/useCattle.ts:
   export function useCattle() {
     return useQuery(['cattle'], () => cattleApi.list())
   }
   ```
4. Update the page component to call the hook instead of importing the constant, and add basic loading/error UI (the `SectionCard` / `MetricCard` primitives can wrap a skeleton state).
5. Do this **one page at a time** — the pages are already isolated from each other, so there's no risk of a partial migration breaking unrelated pages.

---

## 4. Component Layers

| Layer | Location | Responsibility |
|---|---|---|
| Layout | `components/layout/` | `Sidebar`, `Topbar` — app chrome, not page-specific |
| UI primitives | `components/ui/` | Generic, reusable, no domain knowledge (`MetricCard`, `SectionCard`, `StatusPill`, `Avatar`, `BarRow`, `MetricGrid`) |
| Pages | `components/pages/` | One file per feature area (14 total), domain-specific, composes UI primitives + mock/API data |
| Types | `types/index.ts` | Single file, all interfaces/unions in one place — grouped by feature with comment headers |
| Data | `data/index.ts` | Single file, all mock data — this is the seam that gets replaced by real API calls |
| Hooks | `hooks/` | Currently just `useNavigation`; this is where data-fetching hooks will live once the API is connected |
| Utils | `utils/formatters.ts` | Currency/number formatting helpers |

### Styling convention
Tailwind utility classes for layout/spacing/typography, with a handful of inline `style={{ background: '#f8faf8' }}` overrides for exact brand colors not in the default Tailwind palette. New components should follow this same pattern rather than introducing a separate CSS-in-JS system.

---

## 5. Adding a New Page (Checklist)

1. Add the new key to `PageKey` in `src/types/index.ts`.
2. Add any new interfaces for that page's data shape (group under a `// ─── SectionName ───` comment, matching the existing style).
3. Add mock data (or an API hook, going forward) in `src/data/index.ts`.
4. Create `src/components/pages/YourPage.tsx`, composing existing `ui/` primitives where possible before creating new ones.
5. Add a `case` to the `switch` in `App.tsx`'s `PageContent`.
6. Add a nav entry in `Sidebar.tsx`.

---

## 6. Known Gaps / Things a New Contributor Should Know

- **No tests** currently exist in the repo (no test runner configured in `package.json`).
- **No environment config** (`.env` / `.env.example`) yet — needed once the backend is connected, for `VITE_API_BASE_URL` etc.
- **`react-router-dom` is an unused dependency** — either wire it up for real routing or remove it to avoid confusion.
- **No auth/session handling on the frontend yet** — the backend has JWT auth implemented; the frontend has no login screen, token storage, or protected-route logic yet.

---

## 7. Related Repository

The backend (Spring Boot 3 + PostgreSQL + JWT) lives in a separate repo:

**Backend:** _add link here once repo is created_

See that repo's `README.md` for setup and `docs/API.md` for the endpoint reference this frontend is expected to consume.
