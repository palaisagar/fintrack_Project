# FinTrack — Finance Dashboard

A clean, interactive finance dashboard built with **React + JavaScript** and **Recharts** for data visualization.

---

## Getting Started

### Prerequisites
- Node.js 18+
- npm 9+

### Installation

```bash
# 1. Install dependencies
npm install

# 2. Start the dev server
npm run dev
```

Then open [http://localhost:5173](http://localhost:5173) in your browser.

### Build for Production

```bash
npm run build
npm run preview
```

### Deploy to Vercel / Netlify

Push the repo to GitHub, then import it in Vercel or Netlify. Both auto-detect Vite — no extra config needed.

---

## Project Structure

```
src/
├── context/
│   └── AppContext.jsx      # Global state (useReducer) + localStorage sync
├── components/
│   ├── Layout.jsx          # Topbar, nav, role switcher
│   ├── Layout.module.css
│   ├── Overview.jsx        # Summary cards, line chart, doughnut chart
│   ├── Overview.module.css
│   ├── Transactions.jsx    # Table, search, filter, sort, add/edit/delete
│   ├── Transactions.module.css
│   ├── TxnModal.jsx        # Add / edit transaction modal
│   ├── TxnModal.module.css
│   ├── Insights.jsx        # KPI cards, bar chart, category bars, heatmap
│   ├── Insights.module.css
│   ├── UI.jsx              # Shared components (Card, Btn, Tag, MetricCard…)
│   └── UI.module.css
├── data.js                 # Seed data, constants, color map, fmt()
├── App.jsx
├── main.jsx
└── index.css               # CSS variables + global resets
```

---

## Features

| Feature | Details |
|---|---|
| Dashboard Overview | Total balance, income, expenses, savings rate |
| Balance Trend | 6-month cumulative line chart (Recharts) |
| Spending Breakdown | Doughnut chart with category legend |
| Transactions Table | Date, description, category, type, amount |
| Search | Live filter by description or category |
| Filter | By type (income / expense) and category |
| Sort | By date or amount (ascending / descending) |
| Add / Edit / Delete | Full CRUD for transactions (admin only) |
| Role-Based UI | Admin sees all controls; Viewer is read-only |
| Insights | Top category, savings rate, MoM comparison |
| Monthly Bar Chart | Income vs expenses per month |
| Category Breakdown | Proportional bars per spending category |
| Spending Heatmap | Visual intensity across 6 months |
| Export CSV | Download all transactions as CSV |
| Export JSON | Download all transactions as JSON |
| Data Persistence | localStorage — survives page refresh |
| Responsive Design | Mobile-friendly grid layouts |

---

## Technical Decisions

### State Management — `useReducer` + Context
Global state lives in `AppContext`. A single `useReducer` handles all mutations (add, edit, delete transactions, role switching, page navigation). Every change is synced to `localStorage` via a `useEffect`. This keeps state predictable and avoids prop drilling without adding Redux overhead.

### Role-Based UI
Role is stored in global state and toggled via a dropdown in the topbar. The `Transactions` component reads `role` from context and conditionally renders Add / Edit / Delete controls. In a real app this role would come from a decoded JWT; here it's simulated on the frontend.

### Recharts for Visualization
Recharts was chosen over Chart.js because it integrates naturally with React's component model (declarative JSX, no imperative `destroy()` calls). All charts are fully responsive via `ResponsiveContainer`.

### CSS Modules
Each component has a co-located `.module.css` file. This scopes styles locally, avoids class name collisions, and keeps the component folder self-contained.

### Single Source of Truth for Data
All seed data, category colors, month keys, and the `fmt()` formatter live in `data.js`. Components import only what they need, making the data layer easy to swap for a real API.

---

## Assumptions

- Dates follow `YYYY-MM-DD` ISO format.
- The 6-month window is fixed to Oct 2025 – Mar 2026 (matching seed data).
- All amounts are in USD.
- No authentication — role switching is for UI demonstration only.
