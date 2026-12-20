# Kante Design System — Major Design System Benchmarks

> **Status:** Complete baseline research (2026-12-21)
> **Applies to:** `markymakes-dev/kante` (`v0.2.0` → `v1.0.0`)
> **Purpose:** Benchmark 12 influential design systems and open standards against primary-source documentation to decide explicitly what **Kante** adopts, adapts, or rejects.

---

## Executive Synthesis

**Kante** sits in a deliberate, defensible niche: **Swiss Neo-Brutalist Expressive** — combining the structural honesty of Swiss International typography, Dieter Rams / Braun, and Teenage Engineering with the physics-based spring grammar of Material 3 Expressive, the W3C DTCG `2025.10` token standard, Radix Colors' perceptual 12-step inversion, Base UI headless accessibility, and Meta Astryx's AI-ready distribution.

---

## Master Benchmark Matrix

| # | System / Standard | Primary Source | Signature Strength | Kante Verdict |
|---|---|---|---|---|
| 1 | **Material 3 Expressive** | [m3.material.io](https://m3.material.io/) | Physics-based **Spatial vs. Effects** spring tokens (`expressive` / `standard` motion schemes) & shape contrast | **Adopt** motion split & schemes; **Adapt** shapes to Swiss chamfers/notches (no soft blobs) |
| 2 | **W3C DTCG `2025.10`** | [designtokens.org](https://www.designtokens.org/) / [w3.org](https://www.w3.org/) | Final CG spec (`2025.10`): 3-tier token aliasing + native **OKLCH** color support | **Adopt** as canonical `tokens.dtcg.json` single source of truth |
| 3 | **Radix Colors** | [radix-ui.com/colors](https://www.radix-ui.com/colors) | Role-mapped **12-step perceptual scale** (Steps 1–2 bg, 3–5 fills, 6–8 borders, 9–10 solid, 11–12 APCA/WCAG text) + alpha scales | **Adopt** for zero-`!important` Paper Light ↔ Obsidian Dark inversion |
| 4 | **IBM Carbon** | [carbondesignsystem.com](https://carbondesignsystem.com/) | Explicit surface **layering tokens** (`layer-01 → 02 → 03`) & dense enterprise data tables | **Adopt** 3-layer surface model & `1px` flat hairlines inside dense grids |
| 5 | **Vercel Geist** | [vercel.com/geist](https://vercel.com/geist) | Calm achromatic frame, crisp 4px rhythm, tabular monospace precision | **Adopt** neutral frame restraint so one accent drives surgical hierarchy |
| 6 | **Meta Astryx** | [github.com/meta/astryx](https://github.com/meta/astryx) | React 19+ enterprise primitives + **AI-first CLI** (`npx astryx component <Name> --compact`) | **Adopt** AI discoverability (`llms.txt` + compact JSON component manifest) |
| 7 | **shadcn/ui CLI v4 + Base UI** | [ui.shadcn.com](https://ui.shadcn.com/) / [base-ui.com](https://base-ui.com/) | Copy-and-own `registry.json` distribution, headless Base UI, Tailwind v4 `@theme`, `data-slot` hooks | **Adopt** directly — keep Kante's exact React 19 + Base UI + Tailwind v4 stack |
| 8 | **Apple HIG** | [developer.apple.com/design](https://developer.apple.com/design/human-interface-guidelines/) | **44×44pt** touch targets & **concentric corner radius law** (`R_inner = R_outer - gap`) | **Adopt** `>= 44px` coarse-pointer targets & concentric nested radii |
| 9 | **GitHub Primer & Atlassian ADS** | [atlassian.design](https://atlassian.design/) | Explicit semantic token namespaces (`fg`, `bg`, `border`, `radius.*`) across multi-theme surfaces | **Adopt** strict `--kante-{category}-{role}` naming taxonomy |
| 10 | **Shopify Polaris & Stripe (Sail)** | [polaris.shopify.com](https://polaris.shopify.com/) | 4px spacing base, `tabular-nums` currency clarity, resilient form ergonomics | **Adopt** null-safe numeric inputs (`select-on-0`, Backspace-clearable), `isDirty` guards, Undo toasts |
| 11 | **Linear** | LCH single-knob theming | Perceptual hue rotation, keyboard-first calm speed | **Adopt** single-variable `--kante-accent` hue customization + `/` command modal |
| 12 | **Swiss Style / Braun / Teenage Engineering** | [designmuseum.org](https://designmuseum.org/) | Radical clarity, exposed drafting grids, neutral body + surgical color accents, mechanical feel | **Core Identity** — Kante's unmistakable visual soul |

---

## Detailed Notes by System

### 1. Material 3 Expressive (Google)
- Replaced legacy duration+easing curves with **physics-based springs** defined by **stiffness**, **damping**, and **initial velocity** — naturally interruptible mid-gesture.
- Cleanly separates:
  - **Spatial tokens (`*.spatial`):** geometry changes (position, scale, sheets, dock pills). Expressive scheme allows controlled bounce (`damping: 0.6–0.8`, `stiffness: 200–800`).
  - **Effects tokens (`*.effects`):** non-spatial properties (opacity, color, tint). Critically damped (`damping: 1.0`, `stiffness: 800–3800`) — **zero bounce** on color/opacity.
- Three speed tiers: `fast` (chips/toggles), `default` (sheets/menus), `slow` (full-screen transitions).
- **Kante decision:** Adopt the `Spatial` vs. `Effects` split and `Expressive` / `Reduced` global motion schemes. Reject soft blobby shape morphing; replace with architectural **45° Swiss chamfers** and crisp mechanical snaps.

### 2. W3C DTCG `2025.10` Format Module
- First stable Final Community Group Report (published October 28, 2025), backed by Figma, Penpot, Sketch, Style Dictionary, Tokens Studio, and Supernova.
- Standardizes **3-tier token architecture**:
  1. **Primitive (global/raw):** context-agnostic values (e.g., `neutral.1`, `gold.9`).
  2. **Semantic (alias/intent):** purpose-driven aliases that swap by theme polarity (e.g., `bg.canvas`, `fg.default`, `border.emphasis`).
  3. **Component (scoped):** component-bound references (e.g., `dock.surface`, `pin.focusRing`).
- Natively supports **OKLCH** (CSS Color Module Level 4), where equal lightness ($L$) yields consistent perceived brightness across hues.
- **Kante decision:** Author `packages/kante/tokens.dtcg.json` as the single source of truth feeding CSS custom properties, Tailwind v4 `@theme`, and future Figma variables.

### 3. Radix Colors (12-Step Perceptual Scale)
- Every step has a fixed **semantic job** regardless of light/dark mode:
  - `1` App background · `2` Subtle background
  - `3` Component rest fill · `4` Hover fill · `5` Active/selected fill
  - `6` Subtle divider · `7` UI border & focus · `8` Hovered border
  - `9` Solid high-chroma fill · `10` Hovered solid fill
  - `11` Secondary text (APCA Lc 60) · `12` Primary high-contrast text (APCA Lc 90)
- Matching **alpha scales** support overlays, popovers, and surface tints cleanly.
- **Kante decision:** Replace ad-hoc CSS `[data-theme="dark"]` overrides with true **12-step OKLCH neutral scales** (`paper` / `obsidian`) so Light ↔ Dark inversion requires **zero `!important` rules**.

### 4. IBM Carbon Layering Model
- Explicit alternating surface layers (`Background → Layer 01 → Layer 02 → Layer 03`) so nested modals, cards, and inputs stay optically separated in both light and dark themes.
- **Kante decision:** Define `--kante-bg-canvas`, `--kante-bg-surface`, `--kante-bg-subtle`, and `--kante-bg-raised`. Keep **hard `1.5px` ink borders + offset shadows** on elevated cards/CTAs/docks, and **`1px` flat hairlines** inside dense data tables.

### 5. Vercel Geist
- Disciplined achromatic chrome, tight 4px spacing grid, crisp `tabular-nums` monospace metadata, and minimal decorative noise.
- **Kante decision:** Keep surfaces paper-warm/obsidian-clean so the single primary accent (`#F5C518` by default) commands immediate visual focus.

### 6. Meta Astryx
- Open-sourced from 8 years / 13,000+ internal Meta apps (React 19+).
- Ships an **AI-first CLI** (`npx astryx component Button --compact`) that gives coding agents exact token/prop docs with minimal token overhead.
- **Kante decision:** Ship `llms.txt` + a compact JSON component manifest (`registry.json` + props schema) so coding agents generate valid Kante code on the first try without hallucinating props.

### 7. shadcn/ui Registry CLI v4 + Base UI
- Copy-and-own distribution via typed `registry.json` items over HTTP/GitHub.
- Headless **Base UI** primitives paired with Tailwind v4 CSS-first `@theme` and **`data-slot`** attributes for clean composability without wrapper bloat.
- **Kante decision:** Kante already builds on React 19 + Base UI + Tailwind v4 + Motion — standardize `data-slot="kante-*"` across every component and add `registry.json`.

### 8. Apple HIG (Touch Targets & Concentric Corners)
- Minimum **`44×44pt`** tappable target area (aligns with WCAG 2.2 AAA and Android `48dp`).
- **Concentric corner radius formula:** $R_{\text{inner}} = R_{\text{outer}} - \text{padding}$.
- **Kante decision:** Enforce `>= 44px` coarse-pointer hit targets and lock Kante radii to concentric math:
  - Floating Dock: `16px` outer − `6px` (`p-1.5`) padding = **`10px` inner active pill** (exact match!).
  - Elevated Card: `10px` outer − `4px` inner inset = `6px` nested chips (`8px` for standalone controls).

### 9. GitHub Primer & Atlassian Design System (ADS)
- Explicit, predictable token namespaces (`radius.xsmall = 2px`, `small = 4px`, `medium = 6px`, `large = 8px`, `xlarge = 12px`, `full = 999px`) and semantic foreground/border pairs.
- **Kante decision:** Adopt strict semantic prefixes (`--kante-bg-*`, `--kante-fg-*`, `--kante-border-*`, `--kante-accent-*`, `--kante-radius-*`, `--kante-shadow-*`, `--kante-motion-*`).

### 10. Shopify Polaris & Stripe (Sail)
- Strict `4px` spatial rhythm, financial `tabular-nums` alignment, zero-float-drift money math, transparent error recovery (Undo toasts), and honest form controls.
- **Kante decision:** Elevate operational/financial ergonomics directly into core primitives:
  - `KanteNumberField` (null-safe while typing so Backspace always deletes `0`, `select-on-0` focus, `inputMode="decimal"`).
  - `KanteSheet` `isDirty` discard confirmation guard.
  - `KanteToast` with Undo action support.

### 11. Linear
- Perceptual LCH theming allowing brand hue swaps while maintaining contrast ratios, plus ultra-fast `/` command/search workflows.
- **Kante decision:** Enable single-knob accent theming via `--kante-accent-hue` in OKLCH (LevelUpSIDS uses gold; another consumer can switch to cobalt/emerald/crimson cleanly).

### 12. Swiss International Style, Dieter Rams (Braun) & Teenage Engineering
- *Josef Müller-Brockmann:* Mathematical grid, objective typography, zero decorative clutter.
- *Dieter Rams:* *"Less, but better"* — honest, understandable, unobtrusive, thorough down to the last detail.
- *Teenage Engineering:* Exposed engineering grids, monospaced data stamps, tactile mechanical affordances, joyful color coding on neutral hardware.
- **Kante decision:** This lineage defines **why Kante doesn't look like every other SaaS kit**.

---

## Gap Analysis: Kante `v0.2.0` vs. Target `v1.0.0`

| Area | Current (`v0.2.0`) | Target (`v1.0.0`) | Priority |
|---|---|---|---|
| **Token Format** | Flat CSS vars + Dark `!important` overrides in consumer apps | 3-tier W3C DTCG `2025.10` `tokens.dtcg.json` + 12-step OKLCH scales (zero `!important`) | **P0 (`v0.3.0`)** |
| **Motion Presets** | Inline spring values duplicated per component | Centralized `motion.ts` (`Spatial` vs. `Effects`, `Expressive` / `Reduced`) | **P0 (`v0.3.0`)** |
| **Financial Input Ergonomics** | Lives only in LevelUpSIDS (`NeoNumberField`) | First-class `KanteNumberField` in `packages/kante/` (null-safe Backspace + `select-on-0`) | **P0 (`v0.3.0`)** |
| **Composability** | Missing `data-slot` hooks on several primitives | Uniform `data-slot="kante-*"` + `>= 44px` mobile hit-target verification | **P1 (`v0.3.0`)** |
| **Distribution & AI-Readiness** | Copy from GitHub manually | shadcn-compatible `registry.json` + `llms.txt` compact component index | **P1 (`v0.4.0`)** |
| **Component Completeness** | 10 primitives (`Stamp`, `Meter`, `Alert`, `PinOtp`, `Navigation`, `Sheet`, `Select`, `DatePicker`, `TimePicker`) | Full 18-primitive kit (+ `NumberField`, `DataGrid`, `FilterBar`, `Stepper`, `Timeline`, `Toast`, `CommandModal`, `EmptyState`) | **P1 (`v0.4.0`)** |
| **Docs & Testing** | Single-page showcase gallery (`src/App.tsx`) | Multi-route docs site with live token inspector, contrast checker & Playwright a11y suite | **P2 (`v0.5.0`)** |
