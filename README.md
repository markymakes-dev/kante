# Kante

**Swiss Neo-Brutalist Expressive Design System** for React 19, Tailwind v4, Base UI, and Motion.

- **Live Catalog & Docs:** https://kante.levelupsids.bond
- **AI Reference (`llms.txt`):** https://kante.levelupsids.bond/llms.txt
- **Component Registry (shadcn v4):** https://kante.levelupsids.bond/registry.json

*Kante* (German for *edge* or *border*) pairs disciplined Swiss International grid geometry with tactile mechanical spring physics, 12-step OKLCH polarity, architectural chamfered accents, and dual **Paper Light** / **Drafting Obsidian Dark** polarity.

Born inside [LevelUpSIDS](https://github.com/markymakes-dev/levelupsids) and extracted as a copy-and-own component library.

## Principles

1. **Crisp Ink Borders, Zero Mush:** Hard `1.5px` structural borders with tight `2px–4px` offset shadows on elevated cards and CTAs. Flat `1px` hairlines inside dense data tables.
2. **Expressive Mechanical Physics:** `KANTE_MOTION` separates damped **Spatial** springs (geometry, dock pill, toggles) from zero-bounce **Effects** curves (opacity, color, overlays) and respects `prefers-reduced-motion` + `[data-motion="reduce"]`.
3. **Zero Pastel Capsule Soup:** Categories use sharp `8×8px` square **Index Swatches** (`KanteSwatchLabel`), statuses use `4px` **Stamps** (`KanteStamp`), and progress uses segmented **Architectural Meters** (`KanteMeter`).
4. **Dual Polarity + Single-Knob Accent:** Toggle cleanly between **Paper Light** and **Drafting Obsidian Dark** with 12-step OKLCH neutral scales and 5 Swiss ink accents (Gold, Cobalt, Emerald, Orange, Crimson — zero purple/violet).
5. **Single Focus Ring & Zero-Backspace Contract:** Base `:focus-visible` outlines live inside `@layer base` so inputs show a single crisp focus ring, and `KanteNumberField` preserves `null` so Backspace deletes `0` cleanly.

## Primitives & Foundations (`packages/kante/`)

| File / Primitive | Description |
|---|---|
| `tokens.dtcg.json` | Canonical W3C DTCG `2025.10` token file (Primitive → Semantic → Geometry → Motion) |
| `tokens.css` | 12-step OKLCH `paper`/`obsidian` scales, 5-ink `[data-accent]` presets, `[data-motion="reduce"]`, and utility classes |
| `motion.ts` | `KANTE_MOTION` Spatial vs. Effects presets + `resolveKanteTransition` helper |
| `KanteNumberField` | Null-safe Base UI `NumberField` (Backspace clears `0`, select-on-focus, `inputMode="decimal"`) |
| `KanteToggle` | Square-thumb Base UI `Switch` with Spatial Fast spring snap |
| `KanteStepper` | Responsive Swiss multi-step progress track |
| `KanteEmptyState` | Chamfered icon tile placeholder with dashed Swiss framing |
| `KanteSheet` | Base UI `Dialog` drawer/bottom-sheet with inline `isDirty` discard confirmation guard |
| `KanteStamp` / `KanteSwatchLabel` | Hard-edged `4px` monospace stamps & `8×8px` square index swatches |
| `KanteMeter` | Segmented `4px` architectural gauge with vertical dividers & `role="progressbar"` |
| `KanteAlert` | Grounded inline notice banner (`info`, `success`, `warning`, `danger`) |
| `KantePinOtp` | Tactile 4-digit PIN or 6-character OTP input with spring pop, paste, arrow & show/hide support |
| `KanteAppBar` / `KanteFloatingDock` / `KanteRailNav` | Editorial sticky bar, concentric `16px - 6px = 10px` floating dock, and desktop spring rail |
| `KanteSelect` / `KanteDatePicker` / `KanteTimePicker` | Searchable sheet select, 6×7 calendar picker, and 12h PHT time window builder |

## Research & Architecture

- [Design System Benchmarks (`docs/research/01-design-system-benchmarks.md`)](./docs/research/01-design-system-benchmarks.md)
- [Architecture Specification (`docs/ARCHITECTURE.md`)](./docs/ARCHITECTURE.md)

## Local Development

```bash
npm install
npm run dev
npm run build
```

## License

MIT © 2026 Mark Lloyd Añabeza / LevelUpSIDS
