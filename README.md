# HELIOS-X — Cyber Threat Intelligence Dashboard

A dark-themed security operations dashboard UI: sidebar navigation, a live
status bar (network/scan/incident indicators, rotating warning ticker), an
overview page, and an IP Phone Monitoring (SIP) module.

> **Note on origin:** this project was rebuilt from screenshots of an
> existing Replit deployment, since the original source code wasn't
> exported. The visual design, layout, copy, and mock data closely match
> what was shown, but this is a fresh implementation — not a literal copy
> of the original code. The Overview and IP Phone Monitoring pages are
> fully built out; the rest of the sidebar links land on a placeholder
> page ready for you to extend.

---

## Tech stack

- **React 18** + **Vite 5** — fast dev server, instant HMR
- **React Router 6** — client-side routing for the sidebar nav
- **Tailwind CSS 3** — utility-first styling, theme tokens in `tailwind.config.js`
- **lucide-react** — icon set

No backend is required — all data in `src/data/mockData.js` is static/mock
data, and the "live" counters (attempts/min, clock, rotating warnings) are
simulated client-side with `setInterval`.

---

## Project structure

```
helios-x/
├── index.html              # Vite entry HTML
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
└── src/
    ├── main.jsx             # React root + router setup
    ├── App.jsx              # Layout shell + route table
    ├── index.css            # Tailwind layers + global styles/animations
    ├── data/
    │   └── mockData.js      # Nav structure, phone directory, stats, incidents
    ├── components/
    │   ├── Sidebar.jsx       # Left nav, threat level badge, footer status
    │   ├── TopStatusBar.jsx  # Live status bar + rotating warning ticker
    │   ├── StatCard.jsx      # Reusable metric card
    │   └── PageHeader.jsx    # Page title/subtitle
    └── pages/
        ├── Overview.jsx       # Dashboard home
        ├── CommIntercept.jsx  # IP Phone Monitoring (matches screenshots)
        └── Placeholder.jsx    # Stub for not-yet-built sidebar sections
```

---

## Running it locally

### 1. Prerequisites

Install **Node.js 18+** (Node 20 or 22 recommended). Check with:

```bash
node -v
npm -v
```

If you don't have Node installed, get it from [nodejs.org](https://nodejs.org/).

### 2. Install dependencies

Unzip the project, then from inside the `helios-x/` folder:

```bash
cd helios-x
npm install
```

### 3. Start the dev server

```bash
npm run dev
```

Vite will print a local URL, typically:

```
➜  Local:   http://localhost:5173/
```

Open that in your browser. Changes to any file in `src/` hot-reload instantly.

### 4. Build for production (optional)

```bash
npm run build
```

Output goes to `dist/`. Preview the production build locally with:

```bash
npm run preview
```

---

## Extending it

- **Add a new page:** create a component in `src/pages/`, then add a
  `<Route>` for it in `App.jsx`, replacing the matching `<Placeholder />`.
- **Wire up real data:** replace the contents of `src/data/mockData.js`
  with API calls (e.g. `fetch()` in a `useEffect`, or a small Express/Node
  backend if you want a real SIP/network feed instead of mock data).
- **Theme:** all colors, fonts, and the glow shadow live in
  `tailwind.config.js` under `theme.extend` — change the `violet`,
  `magenta`, `cyan`, `danger`, `warn`, `ok` tokens to retheme the whole app.

---

## If you do manage to export the original Replit project later

If you get access to the real source (via Replit's "Download as zip" in the
⋮ menu, or the Shell `zip` method), it's worth diffing it against this
rebuild — there may be backend logic (a real SIP registrar integration,
database, or live network scanner) that a static mock-data UI like this one
can't replicate. Send it over and this project can be merged with the real
backend.
