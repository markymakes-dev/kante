# Kante Architecture Specification (`v0.3.0 → v1.0.0`)

Formal engineering contract translating [`docs/research/01-design-system-benchmarks.md`](./research/01-design-system-benchmarks.md) into concrete token, motion, geometry, component, and AI-readiness rules.

---

## 1. Three-Tier Token Architecture (W3C DTCG `2025.10` + OKLCH)

Kante tokens follow the W3C Design Tokens Community Group `2025.10` hierarchy:

1. **Tier 1 — Primitive (`--kante-raw-*`)**
   - Context-agnostic **12-step OKLCH neutral scales** (`paper` for Light, `obsidian` for Dark) modeled after Radix Colors' functional step jobs:
     - `1–2`: canvas & subtle container backgrounds
     - `3–5`: interactive rest / hover / active fills
     - `6–8`: subtle dividers, structural borders & focus rings
     - `9–10`: solid high-chroma accents & hover fills
     - `11–12`: secondary (AA / Lc 60) & primary (AAA / Lc 90) ink
   - Plus disciplined semantic ink hues: **Gold** (primary accent, default `#F5C518`), **Cobalt**, **Emerald**, **Orange**, **Crimson**, **Slate**. *(Purple/violet is intentionally excluded from the default brand ramp.)*
2. **Tier 2 — Semantic (`--kante-{category}-{role}`)**
   - Surfaces: `--kante-bg-canvas`, `--kante-bg-surface`, `--kante-bg-subtle`, `--kante-bg-raised`
   - Foregrounds: `--kante-fg-default`, `--kante-fg-muted`, `--kante-fg-on-gold`, `--kante-fg-inverse`
   - Borders & Elevation: `--kante-border-strong` (`1.5px`), `--kante-border-hairline` (`1px`), `--kante-shadow-sm` (`2px 2px 0`), `--kante-shadow-md` (`3px 3px 0`), `--kante-shadow-lg` (`4px 4px 0`)
   - Radii: `--kante-radius-swatch` (`2px`), `--kante-radius-stamp` (`4px`), `--kante-radius-control` (`8px`), `--kante-radius-card` (`10px`), `--kante-radius-dock` (`16px`)
   - Single-knob accent support: swapping `--kante-accent-hue` in OKLCH allows white-label branding while keeping contrast predictable.
3. **Tier 3 — Component (`--kante-{component}-{slot}`)**
   - E.g. `--kante-dock-radius`, `--kante-dock-pad`, `--kante-pin-size`, `--kante-field-ring`.
   - Component CSS must reference **Tier 2 semantic tokens**, never raw hex literals.

---

## 2. Motion Grammar (`Spatial` vs. `Effects`)

Adopted directly from Material 3 Expressive's physics split:

| Preset | Category | Motion Spec | Use Case |
|---|---|---|---|
| `KANTE_MOTION.spatialFast` | Spatial | `type: 'spring', stiffness: 520, damping: 24` | Pin/OTP digit pop, chips, micro-taps |
| `KANTE_MOTION.spatialDefault` | Spatial | `type: 'spring', stiffness: 460, damping: 32` | Floating Pill Dock indicator, Rail glide, popovers |
| `KANTE_MOTION.spatialSlow` | Spatial | `type: 'spring', stiffness: 240, damping: 26` | Sheets, drawers, full-panel transitions |
| `KANTE_MOTION.effectsFast` | Effects | `duration: 0.12, ease: [0.22, 1, 0.36, 1]` | Hover colors, border tints, focus ring settle |
| `KANTE_MOTION.effectsDefault` | Effects | `duration: 0.18, ease: [0.22, 1, 0.36, 1]` | Backdrop opacity, fade-in/out overlays |

**Rules:**
- **Zero bounce** on opacity, color, or background transitions (always use `effects*`).
- Honor both OS `prefers-reduced-motion: reduce` and Kante's in-app `[data-motion="reduce"]` override (`duration: 0.01ms`).
- Animate GPU-composited `transform` and `opacity` only.

---

## 3. Geometry, Layering & Ergonomics Contract

- **Concentric Corner Radius Law** ($R_{\text{inner}} = R_{\text{outer}} - \text{padding}$):
  - Floating Dock: `16px` outer − `6px` padding (`p-1.5`) = **`10px` active indicator pill**.
  - Cards & Sheets: `10px` outer, `8px` standalone controls, `4px` stamps & segmented meters, `2px` square index swatches.
- **Architectural Chamfer:** Optional `.kante-chamfer` (`10px` / `12px` 45° top-right cut) reserved for signature icon tiles, feature stamps, and expressive hero moments — never overused inside dense tables.
- **Layering Discipline (Carbon-inspired):**
  - Elevated workspace elements (cards, modals, floating docks, primary CTAs) use `1.5px` crisp borders + hard offset shadows.
  - Dense data tables use flat **`1px` hairlines** and zero nested offset shadows.
- **Touch Target Floor (Apple HIG / WCAG 2.2):** Interactive controls must provide `>= 44×44px` hit area on coarse pointers / mobile viewports (`< 768px`).
- **Single Focus Ring Guarantee:** Base `:focus-visible` outlines live inside `@layer base` so inputs and OTP/PIN cells cleanly display **one single `#F5C518` gold focus ring** (never double blue + gold outlines).
- **Resilient Form Controls:**
  - Numeric/currency inputs (`KanteNumberField`) must **never coerce `null`/`""` to `0` while editing** — allow Backspace to clear `0` cleanly, auto-select `0` on focus, and use `inputMode="decimal"`.
  - Sheets/drawers with editable forms support `isDirty` inline discard confirmation guards.
  - All inputs set `max-width: 100%; min-width: 0;` to guarantee zero horizontal overflow at `360px`.

---

## 4. Component & AI-Readiness Contract

1. **Stack:** React 19 + TypeScript (strict) + Tailwind v4 (`@theme`) + `@base-ui/react` + `motion/react` + `lucide-react`.
2. **`data-slot` Hooks:** Every component root and major sub-part emits `data-slot="kante-<component>"` for zero-wrapper Tailwind overrides.
3. **Accessibility:** Semantic HTML first (`<button>`, `<a>`, `<label>`, `<table>`), keyboard navigation, `role="progressbar"` on meters, `aria-live="polite"` on async notices, and zero `dangerouslySetInnerHTML`.
4. **AI-First Distribution:**
   - `registry.json` (shadcn CLI v4 compatible) so apps can install single Kante primitives cleanly.
   - `llms.txt` + compact prop/token summary so AI coding agents use accurate Kante APIs without hallucinating props or hex values.

---

## 5. Phased Roadmap (`v0.3.0 → v1.0.0`)

| Release | Deliverables |
|---|---|
| **`v0.3.0` (Foundations)** | `tokens.dtcg.json` (W3C `2025.10`), 12-step OKLCH `paper`/`obsidian` scales (zero `!important` dark mode), `packages/kante/motion.ts`, `KanteNumberField`, and uniform `data-slot` hooks across existing 10 primitives. |
| **`v0.4.0` (Full Kit + Registry)** | shadcn-compatible `registry.json`, `llms.txt`, and remaining 8 primitives (`DataGrid`, `FilterBar`, `Stepper`, `Timeline`, `Toast`, `CommandModal`, `EmptyState`, `Toggle`). |
| **`v0.5.0` (Docs & Verification)** | Interactive multi-page docs site with live token explorer, OKLCH/WCAG contrast matrix, copyable snippets, and automated `360px` overflow + keyboard a11y checks. |
| **`v1.0.0` (Stable Release)** | Versioned npm package + public registry endpoint + Figma Variables sync guide. |
