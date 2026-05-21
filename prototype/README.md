# KiND.PRers — Luxury Editorial Prototype

Interactive web prototype for the KiND02 PR platform.

**Design system**: [docs/DESIGN-LUXURY-EDITORIAL.md](docs/DESIGN-LUXURY-EDITORIAL.md) — Playfair + Inter, alabaster/charcoal/gold, 0px radius, cinematic motion.

## Stack

- React 19 + TypeScript + Vite
- Tailwind CSS v4 (design tokens from `prototype-ref01/alpine_precision/DESIGN.md`)
- react-i18next (EN / 中文, top-right toggle)

## Screens

| Route | Reference |
|-------|-----------|
| `/` | PR Digital Team Hub |
| `/crisis` | Crisis Response Center |
| `/intelligence` | Trend & Discourse Intelligence |
| `/workflow` | Workflow Orchestrator |
| `/brand-voice` | Brand Voice Simulation Lab |
| `/methodology` | Master Copy Methodology |

## Development

```bash
cd prototype
npm install
npm run dev
```

Or from repo root:

```bash
./prototype/scripts/dev-up.sh
```

Default URL: http://localhost:5173

Use the language selector in the sidebar (desktop) or top bar (mobile) to switch locales. Preference is stored in `localStorage`.

## Build

```bash
npm run build
npm run preview
```

## Docker + SQLite (AMD64)

Full-stack deploy (static UI + API + SQLite volume):

```bash
# from repo root
cp deploy/env.example .env   # optional: TABLEAI_API_KEY (admin)
./scripts/docker-up.sh
```

See [../docs/DEPLOY-DOCKER.md](../docs/DEPLOY-DOCKER.md).

Local API + Vite dev:

```bash
cd ../server && npm install && npm run dev
cd prototype && npm run dev   # proxies /api → :8080
```
