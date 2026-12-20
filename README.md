# Kante

**Swiss Neo-Brutalist Expressive Design System** for React 19, Tailwind v4, Base UI, and Motion.

*Kante* (German for *edge* or *border*) pairs disciplined Swiss International grid geometry with tactile mechanical spring physics, bold variable typography, architectural chamfered accents, and dual **Paper Light** / **Drafting Obsidian Dark** polarity.

Born inside [LevelUpSIDS](https://github.com/markymakes-dev/levelupsids) and extracted as a copy-and-own component library.

## Principles

1. **Crisp Ink Borders, Zero Mush:** Hard `1.5px` structural borders with tight `2px–4px` offset shadows on elevated cards and CTAs. Flat `1px` hairlines inside dense data tables.
2. **Expressive Mechanical Physics:** Every interactive shift (OTP/PIN pop, Floating Pill Dock glide, drawer snap) uses damped `motion` springs and respects `prefers-reduced-motion`.
3. **Zero Pastel Capsule Soup:** Categories use sharp `8×8px` square **Index Swatches** (`KanteSwatchLabel`), statuses use `4px` **Stamps** (`KanteStamp`), and progress uses segmented **Architectural Meters** (`KanteMeter`).
4. **Dual Polarity:** Toggle effortlessly between **Paper Light** (`#F7F5EE` canvas / `#121826` ink) and **Drafting Obsidian Dark** (`#0E1117` canvas / `#F4F1E8` ink / `#F5C518` edge).
5. **Single Focus Ring Guarantee:** Base `:focus-visible` outlines live inside `@layer base` so `.kante-input` and `.kante-pin-cell` always show a single crisp `#F5C518` gold focus ring — never a double browser + theme ring.

## Components (`packages/kante/`)

| Primitive | Description |
|---|---|
| `tokens.css` | Semantic CSS variables (Light Paper & Drafting Obsidian Dark), `.kante-card`, `.kante-btn`, `.kante-input`, `.kante-pin-cell`, `.kante-dock`, `.kante-chamfer` |
| `KanteStamp` | Hard-edged `4px` monospace status/tier stamp with optional `6×6px` semantic pip |
| `KanteSwatchLabel` | Box-free `8×8px` ink-bordered square index swatch + crisp label |
| `KanteMeter` | Segmented `4px` architectural gauge with vertical dividers & `role="progressbar"` |
| `KanteAlert` | Grounded inline notice banner (`info`, `success`, `warning`, `danger`) |
| `KantePinOtp` | Tactile 4-digit PIN or 6-character OTP input with spring pop, paste, arrow & show/hide support |
| `KanteAppBar` | Calm editorial sticky top bar with quiet status pip + Base UI Popover account menu |
| `KanteFloatingDock` | Mobile floating pill dock (`16px` radius) with `layoutId` spring-sliding gold pill |
| `KanteRailNav` | Desktop sidebar navigation with matching `layoutId` spring indicator |
| `KanteSheet` | Accessible bottom/side drawer powered by `@base-ui/react/dialog` |
| `KanteSelect` | Searchable bottom-sheet select (auto-promotes `> 8` items) with 2-line rows & square swatches |
| `KanteDatePicker` | 6×7 monthly grid with `Calendar ↔ Input` toggle and quick date presets |
| `KanteTimePicker` | 12-hour `PHT` event-window picker with presets & hour/minute controls |

## Research & Architecture

- [Design System Benchmarks (`docs/research/01-design-system-benchmarks.md`)](./docs/research/01-design-system-benchmarks.md) — Primary-source comparison of 12 major systems (Material 3 Expressive, W3C DTCG `2025.10`, Radix Colors, IBM Carbon, Vercel Geist, Meta Astryx, shadcn/ui + Base UI, Apple HIG, Primer/Atlassian, Polaris/Stripe, Linear, and Swiss/Braun/TE).
- [Architecture Specification (`docs/ARCHITECTURE.md`)](./docs/ARCHITECTURE.md) — Formal 3-tier OKLCH token taxonomy, Spatial vs. Effects motion grammar, concentric corner radii, AI-readiness contract, and `v0.3.0 → v1.0.0` roadmap.

## Local Development

```bash
npm install
npm run dev
```

Build the interactive showcase gallery:

```bash
npm run build
```

## License

MIT © 2026 Mark Lloyd Añabeza / LevelUpSIDS
