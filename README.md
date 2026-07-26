# Pocketwise — Expense Tracker

A modern, responsive expense tracker built with React + Vite (JavaScript only —
no TypeScript anywhere in this project) and Redux Toolkit, built on the
latest stable release of every library in the stack as of July 2026.

## Stack (all latest stable versions)

- React 19.2 + Vite 8
- Redux Toolkit 2.12 + React Redux 9
- React Router 8 (the package is now just `react-router` — `react-router-dom`
  is a legacy compatibility re-export, so this project imports directly
  from `react-router`)
- Tailwind CSS 4 (CSS-first config via `@theme` in `src/index.css` — no
  `tailwind.config.js`, using the official `@tailwindcss/vite` plugin)
- Motion 12 (formerly "Framer Motion" — same API, now imported from
  `motion/react` instead of `framer-motion`)
- Recharts 3
- React Hook Form 7.8
- Lucide React 1.x (icons)

## Getting started

Requires Node.js 20.19+ or 22.12+ (Vite 8's minimum).

```bash
npm install
npm run dev
```

Then open the printed local URL (usually `http://localhost:5173`).

To build for production:

```bash
npm run build
npm run preview
```

## Project structure

```
src/
├── components/        # Reusable, mostly presentational UI pieces
│   └── skeletons/      # Loading-skeleton components
├── pages/              # Route-level components (Dashboard, Expenses)
├── redux/
│   ├── store.js        # configureStore() — combines both slices
│   └── slices/
│       ├── expenseSlice.js   # expenses, selectedExpense, loading
│       └── uiSlice.js        # darkMode, sidebarOpen, modalOpen
├── hooks/               # useExpenses (memoized selectors), useTheme, useToast
├── utils/                # formatCurrency, dateUtils
└── data/                 # dummyExpenses.js — realistic seed data
```

## The Redux flow, in one page

1. **`store.js`** combines two slices with `configureStore`: `expenses` and `ui`.
2. **`expenseSlice.js`** owns all expense data. `createSlice` auto-generates
   action creators (`addExpense`, `updateExpense`, `deleteExpense`,
   `selectExpense`) and their reducer logic together — no manual action
   type strings, no switch statements. Reducers "mutate" `state` directly
   thanks to Immer under the hood, producing a new immutable state safely.
3. **`uiSlice.js`** owns view-only state: `darkMode`, `sidebarOpen`, `modalOpen`.
   Keeping UI state separate from data state is a common Redux Toolkit
   pattern — they change for different reasons and stay easy to reason about.
4. Components read state with **`useSelector`**, usually through the
   memoized selectors in `hooks/useExpenses.js` (built with `createSelector`
   so derived values like totals only recompute when `expenses` changes).
5. Components write state with **`useDispatch`**, e.g.
   `dispatch(addExpense(payload))` from the Add/Edit modal after React Hook
   Form validates the input.
6. Search, category filter, and sort order are kept as **local component
   state** in `ExpenseTable.jsx` (not Redux) — they're transient "view"
   concerns derived from the store's data, not data the rest of the app
   needs to share.

## Notes on the current library versions

- **Tailwind CSS v4** dropped `tailwind.config.js` in favor of CSS-first
  configuration. All design tokens (colors, fonts, radii, shadows) live in
  the `@theme { ... }` block at the top of `src/index.css`, and dark mode is
  wired up with `@custom-variant dark (&:where(.dark, .dark *));` so the
  `dark:` prefix keeps working exactly like Tailwind v3's `class` strategy.
- **Motion** (the project formerly known as Framer Motion) kept the exact
  same component API — `motion.div`, `AnimatePresence`, etc. — only the
  import path changed, from `framer-motion` to `motion/react`.
- **React Router v8** ships `BrowserRouter`, `Routes`, `Route`, and `NavLink`
  directly from the `react-router` package now; `react-router-dom` still
  exists purely as a re-export for apps mid-upgrade from v6.
- Dark/light theme is stored in `ui.darkMode` and applied by toggling a
  `dark` class on `<html>` (see `hooks/useTheme.js`).
- Toast notifications live in a small React Context (`hooks/useToast.jsx`)
  rather than Redux, since they're transient UI feedback, not app data.
- Loading skeletons are toggled by `expenses.loading`, flipped on briefly on
  first load to simulate an API fetch.
- Empty states appear both when there are zero expenses and when a
  search/filter combination matches nothing.
