# Kante (`v1.0.0`)

**Swiss Neo-Brutalist Expressive Design System** for React 19, Tailwind v4, Base UI, Motion, Recharts v3, and TanStack Table v9.

- **Live Catalog & Docs:** https://kante.levelupsids.bond
- **AI Reference (`llms.txt`):** https://kante.levelupsids.bond/llms.txt
- **Component Registry (shadcn v4):** https://kante.levelupsids.bond/registry.json

*Kante* (German for *edge* or *border*) pairs disciplined Swiss International grid geometry with tactile mechanical spring physics, 12-step OKLCH polarity, architectural chamfered accents, and dual **Paper Light** / **Drafting Obsidian Dark** polarity.

Born inside [LevelUpSIDS](https://github.com/markymakes-dev/levelupsids) and shipped as a copy-and-own component library.

## What's in `v1.0.0`

- **55+ Swiss Neo-Brutalist Expressive primitives** wrapping `@base-ui/react`, zero purple/violet, zero `!important` dark-mode overrides.
- **16 pure-SVG + Motion animated icons** (`packages/kante/icons/AnimatedIcons.tsx`) with zero Lottie overhead.
- **6 kinetic Swiss loaders** (`hex-pulse`, `block-step`, `equalizer`, `dot-matrix`, `chamfer-ring`, `bars`) + linear, stepped, indeterminate, radial, and top progress bars + `KanteSkeleton` + `KanteBanner`.
- **Tier 1 zero-dependency SVG micro-charts** (`Sparkline`, `BarList`, `Tracker`, `Heatmap`, `RadialGauge`, `StatCard`).
- **Tier 2 Recharts v3 wrappers** (`Bar`, `Line`, `Area`, `Donut`, `Composed` + `KanteChartContainer` & `KanteChartTooltip`).
- **TanStack Table v9 `KanteDataGrid`** with search, sorting, pagination, multi-select checkboxes, CSV export, and automatic mobile card fallback, plus `FilterBar`, `Timeline`, `DiffPill`, `Calendar`, `DateRangePicker`, and `KanteCodeBlock`.
- **6 Copy-and-Own Page Blocks** (`Hero`, `KPI Bento`, `Auth`, `Settings`, `Pricing`, `Error State`).
- **Upgraded 36-page interactive catalog** with `Cmd/Ctrl+K` search and `localStorage` persistence for theme, accent, and reduced motion.

## Local Development

```bash
npm install
npm run dev
npm run build
```

## Research & Architecture

- [Design System Benchmarks (`docs/research/01-design-system-benchmarks.md`)](./docs/research/01-design-system-benchmarks.md)
- [Component Ecosystem Landscape (`docs/research/02-component-ecosystem-landscape.md`)](./docs/research/02-component-ecosystem-landscape.md)
- [Architecture Specification (`docs/ARCHITECTURE.md`)](./docs/ARCHITECTURE.md)

## License

MIT © 2026 Mark Lloyd Añabeza / LevelUpSIDS
