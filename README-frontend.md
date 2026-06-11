# 🚀 Launch Tracker — Frontend

Mission-control style dashboard for global orbital launch data. Consumes the [Launch Tracker API](https://github.com/yourusername/launch-tracker-api) (Rails) and visualizes launches, statistics, and real-time countdowns.

**Live demo:** _coming soon_

---

## Screenshots

_Add screenshots here after deploy — homepage with countdown, launches list, stats page._

## Features

- **Live countdown** — T-minus timer to the next scheduled launch, updating every second
- **Launch database** — Paginated list of all tracked launches with full-text search (debounced) and quick-filter chips by provider
- **Statistics dashboard** — Animated counters, launches-per-year bar chart, provider distribution bars, per-rocket success rate table
- **Responsive** — Mobile-first layout, adapts from 380px to widescreen
- **Accessibility** — `prefers-reduced-motion` respected, semantic HTML, ARIA roles on timer

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | React 18 + Vite |
| Routing | React Router v6 |
| HTTP | Axios |
| Charts | Recharts |
| Styling | Vanilla CSS with design tokens (CSS custom properties) |
| Fonts | Space Grotesk (display) + JetBrains Mono (data/telemetry) |

## Design System

The UI follows a **mission control / telemetry** aesthetic:

- **Palette** — Deep space black (`#05030a`), violet (`#8b5cf6`), cyan (`#22d3ee`), magenta accents
- **Status colors** — Green (success), red (failure), amber (upcoming, with pulse animation)
- **Typography** — Space Grotesk for headings and UI, JetBrains Mono for all data readouts (dates, stats, badges)
- **Effects** — Dual-layer CSS starfield with parallax drift, glassmorphism cards, gradient bar fills, easeOutCubic count-up animations
- **Interactions** — Hover lifts on cards with violet glow, focus rings on inputs, chip toggle with gradient fill

No component library. All CSS is custom, organized as design tokens in `index.css`.

## Project Structure

```
src/
├── api/
│   └── client.js              Axios instance (baseURL: localhost:3000)
├── hooks/
│   ├── useDebounce.js         Debounce hook for search input
│   └── useCountUp.js          Animated number counter (easeOutCubic)
├── components/
│   ├── Navbar.jsx             Sticky nav with orbit animation logo
│   ├── Countdown.jsx          Live T-minus countdown timer
│   ├── LaunchCard.jsx         Launch card with status rail + badge
│   └── StatsChart.jsx         Recharts bar chart (gradient fill)
├── pages/
│   ├── Home.jsx               Hero + next launch countdown + upcoming list
│   ├── Launches.jsx           Searchable, filterable, paginated launch list
│   └── Stats.jsx              Stat cards + chart + provider bars
├── App.jsx                    Router setup + starfield layer
├── main.jsx                   Entry point (StrictMode)
└── index.css                  Design tokens + all component styles
```

## Run Locally

**Prerequisites:** Node.js 18+, the [Launch Tracker API](https://github.com/yourusername/launch-tracker-api) running on port 3000

```bash
git clone https://github.com/yourusername/launch-tracker-frontend.git
cd launch-tracker-frontend

npm install
npm run dev
```

Open `http://localhost:5173`. The app expects the Rails API at `http://localhost:3000/api/v1/`.

To point to a different API host, edit `src/api/client.js`:

```js
const api = axios.create({
  baseURL: "https://your-api-host.com/api/v1",
});
```

## Build for Production

```bash
npm run build
npm run preview    # preview the production build locally
```

Output in `dist/` — deploy to Vercel, Netlify, or any static host.

## Backend

This frontend requires the companion Rails API: [launch-tracker-api](https://github.com/yourusername/launch-tracker-api). The API aggregates data from Launch Library 2 and exposes REST endpoints for launches, rockets, and statistics.

## License

MIT
