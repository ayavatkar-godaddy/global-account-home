# Global Account Home — GoDaddy UX Prototypes

High-fidelity React prototypes for comparing **five** Global Account Home dashboard layouts. Built for design reviews and team walkthroughs.

## Prerequisites

- [Node.js](https://nodejs.org/) **18+** (20+ recommended)
- npm (included with Node)

## Quick start (for your team)

```bash
git clone https://github.com/ayavatkar-godaddy/global-account-home.git
cd global-account-home
npm install
npm run dev
```

Open the URL from the terminal (usually **http://localhost:5173**).

Use the **UX Format A–E** tabs at the top, or open formats directly:

| Format | URL | Description |
|--------|-----|-------------|
| A | `/format-a` | Dark icon rail + project cards |
| B | `/format-b` | Leaderboard + contextual action feed |
| C | `/format-c` | All-up executive briefing stream |
| D | `/format-d` | Icon dock + slide-out projects + venture briefings |
| E | `/format-e` | Alerts, good moves, performance sections |

## Stack

- React 19 + TypeScript
- Vite
- Tailwind CSS v4
- [lucide-react](https://lucide.dev/) icons
- React Router (format comparison tabs)

## Scripts

| Command | Purpose |
|---------|---------|
| `npm run dev` | Start local dev server with hot reload |
| `npm run build` | Production build to `dist/` |
| `npm run preview` | Preview the production build locally |

## Project structure

```
src/
  variants/
    format-a/     UX Format A
    format-b/     UX Format B
    format-c/     UX Format C
    format-d/     GlobalAccountHome (briefing cards)
    format-e/     GlobalAccountHome v2 (sections UI)
  components/
    comparison/   UxFormatTabs (format switcher)
```

## Tips for comparing formats

- Open **two browser tabs** side by side (e.g. `/format-a` and `/format-e`).
- Format-specific code lives only under `src/variants/format-*` — edit one format without affecting others.

## Troubleshooting

- **Blank page after pulling latest:** hard refresh (`Cmd+Shift+R` on Mac, `Ctrl+Shift+R` on Windows).
- **Port in use:** Vite may use `5174` if `5173` is taken — check the terminal output.
- **Install errors:** delete `node_modules` and run `npm install` again.
