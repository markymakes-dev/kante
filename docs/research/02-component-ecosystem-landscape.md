# Kante Design System — Component, Motion, Icon, Progress & Dataviz Landscape

> **Status:** Complete ecosystem research (2026-12-21)
> **Applies to:** `markymakes-dev/kante` (`v0.3.0` → `v1.0.0`) and `markymakes-dev/levelupsids` (`v3.3.0+`)
> **Companion doc:** [01-design-system-benchmarks.md](./01-design-system-benchmarks.md)
> **Purpose:** Audit why Kante `v0.3.0` feels small, catalog 65+ real-world website components across 10 categories, benchmark the best modern libraries for **animation, icons, progress/loaders, graphs/charts, and specialized app primitives**, and define a concrete, zero-bloat roadmap from `v0.3.0` to `v1.0.0`.

---

## 1. Executive Diagnosis: Why Kante Feels Small (and the Huge Hidden Opportunity)

Kante `v0.3.0` currently exports **13 component modules** (`Alert`, `DatePicker`, `EmptyState`, `Meter`, `Navigation` [`KanteAppBar`, `KanteFloatingDock`, `KanteRailNav`], `NumberField`, `PinOtp`, `Select`, `Sheet`, `Stamp` [`KanteStamp`, `KanteSwatchLabel`], `Stepper`, `TimePicker`, `Toggle`) plus `motion.ts` (`KANTE_MOTION`).

Yet `v:\dev\kante\package.json` **already ships `@base-ui/react@1.10.0`**, which exposes **39+ production-ready, tree-shakable, unstyled accessible primitives** out of the box — and Kante currently wraps only **4 of them** (`dialog`, `popover`, `number-field`, `switch`)!

| Already Used by Kante `v0.3.0` | Installed in `@base-ui/react@1.10.0` — Unused (**0 New Dependencies!**) |
|---|---|
| `dialog` (`KanteSheet`) | `accordion`, `alert-dialog`, `autocomplete`, `avatar`, `button`, `checkbox`, `checkbox-group` |
| `popover` (`Select`, `DatePicker`, `TimePicker`, `AppBar`) | `collapsible`, `combobox`, `context-menu`, `drawer`, `field`, `fieldset`, `form` |
| `number-field` (`KanteNumberField`) | `input`, `listbox`, `menu`, `menubar`, `meter`, `navigation-menu`, `otp-field` |
| `switch` (`KanteToggle`) | `password-field`, `preview-card`, `progress`, `radio`, `radio-group`, `scroll-area`, `select` |
| — | `separator`, `slider`, `tabs`, `toast`, `toggle`, `toggle-group`, `toolbar`, `tooltip` |

*(Verified directly against `v:\dev\kante\node_modules\@base-ui\react\package.json` v1.10.0.)*

**Strategic Takeaway:** Kante can nearly **triple its component surface (13 → ~40 core primitives)** in Wave 1 with **zero new runtime dependencies** before selectively adding specialized optional peers for charts, data grids, drag-and-drop, and rich motion.

---

## 2. Complete Website Component Taxonomy (65+ Components across 10 Categories)

Status Legend:
- **Shipped (`v0.3.0`)**: Already exported from `packages/kante/components/index.ts`.
- **Base UI Ready (`0 deps`)**: Primitive already installed in `@base-ui/react@1.10.0`; needs Swiss Neo-Brutalist styling & Kante motion wrapper.
- **New Pattern (`0 deps`)**: Pure React/SVG/CSS/Motion pattern requiring zero extra npm packages.
- **Optional Peer**: Install only when a consumer needs it (keeps core Kante tiny).

### Category A — Core Actions & Structure (10)
| Component | Kante Status | Primary Backing / Notes |
|---|---|---|
| `KanteButton` | CSS-only (`.kante-btn`) | Promote to typed React component wrapping `@base-ui/react/button` (`primary`, `gold`, `surface`, `danger`, `ghost`, `icon`, `loading` state) |
| `KanteButtonGroup` / `SplitButton` | **New Pattern (`0 deps`)** | Attached `1.5px` shared-border horizontal bar with primary action + `menu` chevron |
| `KanteCopyButton` | **New Pattern (`0 deps`)** | Clipboard action with animated checkmark morph + `aria-live="polite"` feedback (replaces `SakugaCopy`) |
| `KanteLink` | **New Pattern (`0 deps`)** | Swiss editorial underline + external-arrow indicator |
| `KanteCard` (+ `GrainCard` variant) | CSS-only (`.kante-card`) | Promote to compound component (`Header`, `Body`, `Footer`, `topBar`, `chamfer`, `interactive`) |
| `KanteKbd` | **New Pattern (`0 deps`)** | Hard-edged monospace keycap (`1.5px` border, `2px` offset shadow) |
| `KanteSeparator` | **Base UI Ready (`0 deps`)** | `@base-ui/react/separator` (horizontal/vertical + optional center mono label) |
| `KanteScrollArea` | **Base UI Ready (`0 deps`)** | `@base-ui/react/scroll-area` with crisp rectangular Swiss scrollbar thumb |
| `KanteAspectRatio` | **New Pattern (`0 deps`)** | CSS `aspect-ratio` frame container for media, QR codes, and receipt previews |
| `KanteBadge` / `KanteStamp` / `KanteSwatchLabel` | **Shipped (`v0.3.0`)** | 4px Swiss stamp + 8×8px index swatch (zero soft pills) |

### Category B — Forms & Inputs (15)
| Component | Kante Status | Primary Backing / Notes |
|---|---|---|
| `KanteField` / `Fieldset` / `Form` | **Base UI Ready (`0 deps`)** | `@base-ui/react/field`, `fieldset`, `form` — unified labels, descriptions, validation errors |
| `KanteInput` | CSS-only (`.kante-input`) | Promote to `@base-ui/react/input` with single crisp accent focus ring guarantee |
| `KanteInputGroup` | **New Pattern (`0 deps`)** | Composable prefix/suffix addons (icons, `₱`, copy button, inline select, character count) |
| `KantePasswordField` | **Base UI Ready (`0 deps`)** | `@base-ui/react/password-field` + optional strength meter bar |
| `KanteTextarea` | **New Pattern (`0 deps`)** | Auto-growing height (`field-sizing: content` + fallback) + live character counter |
| `KanteNumberField` | **Shipped (`v0.3.0`)** | `@base-ui/react/number-field` — null-safe Backspace-on-0, `select-on-0`, `44px` mobile steppers |
| `KantePinOtp` | **Shipped (`v0.3.0`)** | Evaluate migrating internals to `@base-ui/react/otp-field` while keeping `mode="alphanumeric"` + custom forbidden-char callbacks |
| `KanteToggle` (Switch) | **Shipped (`v0.3.0`)** | `@base-ui/react/switch` + `KANTE_MOTION.spatialFast` |
| `KanteCheckbox` & `CheckboxGroup` | **Base UI Ready (`0 deps`)** | `@base-ui/react/checkbox` + `checkbox-group` (supports indeterminate state for data tables) |
| `KanteRadioGroup` (incl. Radio Cards) | **Base UI Ready (`0 deps`)** | `@base-ui/react/radio-group` + `radio` (supports boxed Swiss selection cards) |
| `KanteSegmentedControl` / `ToggleGroup` | **Base UI Ready (`0 deps`)** | `@base-ui/react/toggle` + `toggle-group` with `motion` `layoutId` sliding active block |
| `KanteSlider` (Single & Range) | **Base UI Ready (`0 deps`)** | `@base-ui/react/slider` with rectangular Swiss thumb, tick marks, and tabular readout |
| `KanteSelect` | **Shipped (`v0.3.0`)** | Currently Popover + Sheet; align desktop/native semantics with `@base-ui/react/select` |
| `KanteCombobox` / `Autocomplete` / `TagInput` | **Base UI Ready (`0 deps`)** | `@base-ui/react/combobox` + `autocomplete` — multi-select chips, async search, create-new option |
| `KanteFileDropzone` / `DateRangePicker` / `ColorSwatchPicker` / `Rating` | **New Pattern (`0 deps`)** | Drag-drop upload queue, dual-month range calendar, 5-ink accent picker, geometric rating ticks |

### Category C — Navigation & Wayfinding (9)
| Component | Kante Status | Primary Backing / Notes |
|---|---|---|
| `KanteAppBar` | **Shipped (`v0.3.0`)** | Editorial sticky header + live pip + account popover |
| `KanteFloatingDock` | **Shipped (`v0.3.0`)** | Mobile `< 1024px` bottom dock with `motion` `layoutId` spring pill |
| `KanteRailNav` | **Shipped (`v0.3.0`)** | Desktop `>= 1024px` left rail with `motion` `layoutId` |
| `KanteTabs` | **Base UI Ready (`0 deps`)** | `@base-ui/react/tabs` (`underline`, `boxed`, and `pill` variants with `layoutId` indicator) |
| `KanteBreadcrumb` | **New Pattern (`0 deps`)** | Semantic `<nav aria-label="Breadcrumb">` with `/` separators and mobile collapse menu |
| `KantePagination` | **New Pattern (`0 deps`)** | Tabular page numbers, prev/next, page-size selector, compact mobile mode |
| `KanteCommandPalette` | **Optional Peer / New** | Upgrade docs `CommandSearch` via **`cmdk`** (MIT) or `@base-ui/react/dialog` + `autocomplete` |
| `KanteNavigationMenu` / `Menubar` | **Base UI Ready (`0 deps`)** | `@base-ui/react/navigation-menu` + `menubar` (mega-menus and app command strips) |
| `KanteToolbar` & `KanteToc` | **Base UI Ready (`0 deps`)** | `@base-ui/react/toolbar` (editor/filter toolbars) + IntersectionObserver docs scrollspy |

### Category D — Overlays & Menus (8)
| Component | Kante Status | Primary Backing / Notes |
|---|---|---|
| `KanteSheet` | **Shipped (`v0.3.0`)** | `@base-ui/react/dialog` — right/bottom sheet with `isDirty` inline discard guard |
| `KanteDrawer` (Gesture Drag) | **Base UI Ready (`0 deps`)** | `@base-ui/react/drawer` — native swipe-to-dismiss mobile bottom sheet (alternative to `vaul`) |
| `KanteDialog` (Centered Modal) | **Base UI Ready (`0 deps`)** | `@base-ui/react/dialog` with `KANTE_MOTION.effectsDefault` backdrop + `spatialFast` pop |
| `KanteAlertDialog` (Confirm/Destructive) | **Base UI Ready (`0 deps`)** | `@base-ui/react/alert-dialog` — focus-trapped destructive confirmation (replaces `window.confirm`) |
| `KanteDropdownMenu` | **Base UI Ready (`0 deps`)** | `@base-ui/react/menu` — nested submenus, checkbox items, radio items, keyboard shortcuts |
| `KanteContextMenu` | **Base UI Ready (`0 deps`)** | `@base-ui/react/context-menu` — right-click / long-press actions on table rows and cards |
| `KantePopover` & `KanteTooltip` | **Base UI Ready (`0 deps`)** | `@base-ui/react/popover` + `tooltip` (instant group delay via `Tooltip.Provider`) |
| `KantePreviewCard` (Hover Card) & `Lightbox` | **Base UI Ready (`0 deps`)** | `@base-ui/react/preview-card` for student/profile/receipt hover previews + zoom modal |

### Category E — Progress Indicators, Loaders & Feedback (10)
| Component | Kante Status | Primary Backing / Notes |
|---|---|---|
| `KanteAlert` | **Shipped (`v0.3.0`)** | 4px semantic left-stripe inline status/alert banner |
| `KanteMeter` | **Shipped (`v0.3.0`)** | Multi-segment architectural gauge (`data-slot="kante-meter"`) |
| `KanteProgress` (Linear + Indeterminate) | **Base UI Ready (`0 deps`)** | `@base-ui/react/progress` — determinate, indeterminate sweep, buffer track, optional **stepped tick marks** |
| `KanteRadialProgress` / `RingGauge` | **New Pattern (`0 deps`)** | Crisp SVG arc/ring gauge (`strokeDashoffset` + `tabular-nums` center readout + optional segmented chamfered ticks) |
| `KanteTopProgress` (Route/Fetch Bar) | **New Pattern (`0 deps`)** | Global `3px` viewport progress bar for navigation/async mutations (inspired by **`bprogress`** / NProgress) |
| `KanteLoader` (Kinetic Swiss Spinners) | **New Pattern (`0 deps`)** | 6–8 bespoke CSS/SVG loaders inspired by **`ldrs`** (zero deps): `HexPulse`, `DraftingGrid`, `DotMatrix`, `TickRing`, `SquareOrbit`, `BarWave` |
| `KanteSkeleton` | **New Pattern (`0 deps`)** | Composable Swiss wireframe skeletons (`Line`, `Avatar`, `Card`, `TableRows`, `ChartBlock`) with subtle reduced-motion-safe shimmer |
| `KanteToast` (Promise + Undo Stack) | **Base UI Ready (`0 deps`)** | `@base-ui/react/toast` (or **Sonner** optional peer) — swipeable stack, `promise()` morphing state, built-in Undo button |
| `KanteBanner` / `OfflineBar` | **New Pattern (`0 deps`)** | Full-width sticky system strip (period locked, offline queue, new version available) |
| `KanteStepper` & `KanteEmptyState` | **Shipped (`v0.3.0`)** | Multi-step progress track + `.kante-chamfer` empty placeholder |

> **Design Note on Material 3 Expressive Progress:** M3 Expressive introduced **wavy linear/circular progress tracks** and shape-morphing loading indicators for short (<5s) operations to reduce perceived wait time. For **Kante**, adapt the *expressive energy* without soft organic blobs: use **geometric square-wave / stepped-tooth tracks**, **chamfered rotating hex pulses**, and **spring-snapped determinate fills** rather than rounded squiggles.

### Category F — Data Display & Structured Content (11)
| Component | Kante Status | Primary Backing / Notes |
|---|---|---|
| `KanteDataGrid` | **Optional Peer** | Promote LevelUpSIDS's `NeoDataGrid` powered by **`@tanstack/react-table`** + **`@tanstack/react-virtual`** (sorting, filtering, pinning, column resize, inline editing, CSV export) |
| `KanteFilterBar` & `SavedFilterChip` | **New Pattern (`0 deps`)** | Promote from LevelUpSIDS (`web/src/components/ui/filters.tsx`) with active-filter clear-all |
| `KanteAccordion` & `KanteCollapsible` | **Base UI Ready (`0 deps`)** | `@base-ui/react/accordion` + `collapsible` (replaces `SakugaAccordion`) |
| `KanteTimeline` & `DiffPill` | **New Pattern (`0 deps`)** | Promote from LevelUpSIDS (`web/src/components/ui/timeline.tsx`) for activity logs and audit diffs |
| `KanteStatCard` (KPI + Delta + Sparkline) | **New Pattern (`0 deps`)** | Swiss editorial KPI block combining `tabular-nums`, rolling **`NumberFlow`** value, delta `KanteStamp`, and inline `KanteSparkline` |
| `KanteAvatar` & `AvatarGroup` | **Base UI Ready (`0 deps`)** | `@base-ui/react/avatar` — square `8px`/chamfered framing, initials fallback, status pip, overlapping stack |
| `KanteCodeBlock` & `DiffViewer` | **Optional Peer** | Zero-dep styled block in core; optional **`shiki`** highlighting for docs & dev tools |
| `KanteDescriptionList` | **New Pattern (`0 deps`)** | Crisp key–value ledger grid (`1px` hairline dividers, mono keys, tabular values) |
| `KanteTreeView` | **New Pattern (`0 deps`)** | Keyboard-navigable folder/org/committee hierarchy with ARIA `tree`/`treeitem` roles |
| `KanteCarousel` | **Optional Peer** | **`embla-carousel-react`** — native touch physics, dots, thumbnails, autoplay plugin |
| `KanteCalendar` & `KanteDatePicker` / `TimePicker` | **Partial (`v0.3.0`)** | Extract standalone `KanteCalendar` (month grid with event dots + multi-date/range selection) + add `KanteDateRangePicker` |

---

## 3. Graphs, Charts & Data Visualization Benchmarks

| Library | Renderer | License | Bundle / Weight | Best For | Kante Verdict |
|---|---|---|---|---|---|
| **Recharts** + **shadcn/ui Charts** | SVG | MIT | Moderate (~60–90 KB gz) | Standard dashboards, bar/line/area/pie/composed, SSR-safe | **Adopt (Tier 2 Standard)** — wrap with Swiss axes, `1.5px` strokes, `0px`–`2px` bar corners, Kante 5-ink CSS vars, crisp hover tooltip |
| **Tremor Raw** | SVG + Tailwind | MIT | Copy-paste | KPI cards, `BarList`, `Tracker` (uptime/attendance blocks), `CategoryBar` | **Adopt Patterns** — re-skin `BarList`, `Tracker`, and `CategoryBar` into zero-dep Kante primitives |
| **Apache ECharts** | Canvas / SVG | Apache-2.0 | Heavy (~300+ KB gz full; tree-shakable) | 10k+ points, heatmaps, gauges, sankey, geospatial maps | **Optional Peer (Tier 3 Heavy BI)** — document recipe for large datasets |
| **visx** (Airbnb) | SVG | MIT | Modular (small per pkg) | Bespoke custom visualizations & design-system primitives | **Optional Reference** — great math helpers if bespoke charts outgrow SVG |
| **Nivo** | SVG / Canvas / HTML | MIT | Moderate–Heavy | Heatmaps, calendar matrices, chord/treemap/bump charts | **Reference** — great UX inspiration for attendance heatmaps |
| **Observable Plot** | SVG | ISC | Moderate | Statistical / exploratory plotting (grammar of graphics) | **Skip for core** (imperative DOM integration) |
| **Unovis** (F5) | SVG / Canvas | Apache-2.0 | Modular | Cross-framework TS dashboards, maps, XY/flow charts | **Watch / Alternative** |
| **Chart.js** (`react-chartjs-2`) | Canvas | MIT | Lightweight (~65 KB gz) | Simple fast canvas line/bar/doughnut/radar charts | **Skip** (less composable with Tailwind CSS tokens than Recharts) |
| **TradingView Lightweight Charts** | Canvas | Apache-2.0 | Very small (~45 KB gz) | High-frequency financial time series & zoomable line charts | **Skip** (overkill for org/admin dashboards) |
| **XYFlow** (`@xyflow/react`) | HTML + SVG | MIT | Moderate | Node-based workflow builders, org charts, dependency graphs | **Optional Peer** — ideal future recipe for SIDS committee org charts / workflow maps |

### Recommended Kante 2-Tier Dataviz Architecture
1. **Tier 1 — Zero-Dep Micro-Charts (`packages/kante/charts/`, `0 deps`):**
   - `KanteSparkline` (SVG line/area/bar trend inside KPI cards)
   - `KanteBarList` (ranked horizontal breakdown bars — e.g., collections by section, budget by committee)
   - `KanteTracker` (discrete status grid blocks — inspired by Tremor Tracker, ideal for attendance streaks & uptime!)
   - `KanteHeatmap` (7×N contribution / attendance calendar grid with 5-step intensity scale)
   - `KanteRadialGauge` (semi-circle / full-circle KPI arc with target marker)
2. **Tier 2 — Full Charting Wrappers (Optional `recharts` peer):**
   - `KanteChartContainer` + `KanteChartTooltip` + `KanteChartLegend` (modeled on shadcn/ui Charts: binds `--kante-gold`, `--kante-cobalt`, `--kante-emerald`, `--kante-orange`, `--kante-crimson` directly with crisp `1.5px` ink tooltips, `0` drop-blur, dashed drafting gridlines, and `tabular-nums` axes).
   - Wraps `BarChart`, `LineChart`, `AreaChart`, `DonutChart`, and `ComposedChart` (e.g., Collected vs. Expenses vs. Cash on Hand).

---

## 4. Animation & Motion Engines + Reference Motion UI Libraries

### Animation Engines
| Engine | License | Best For | Kante Verdict |
|---|---|---|---|
| **Motion** (`motion/react`) | MIT | Declarative React springs, `layoutId` pills, `AnimatePresence`, drag gestures, WAAPI hybrid | **Core Engine (Already Installed)** — keep centralized in `motion.ts` |
| **GSAP** (`gsap` + `useGSAP`) | **100% Free** (all plugins incl. `ScrollTrigger`, `MorphSVG`, `SplitText`, `Flip` now free for commercial use) | Complex sequenced marketing timelines, scroll storytelling, SVG morphing | **Optional Recipe (Marketing/Hero)** — never needed in dense CRUD chrome |
| **NumberFlow** (`@number-flow/react`) | MIT | Smooth localized digit-rolling animations for `₱` currency, counters, Volts, and KPI deltas | **High-Value Optional Peer** — pairs extraordinarily well with Kante's `tabular-nums` mono numerals |
| **Rive** (`@rive-app/react-canvas`) | MIT runtime | Interactive state-machine vector graphics reacting to user input | **Optional (Brand/Onboarding)** — heavy WASM runtime; skip for core primitives |
| **Anime.js v4** | MIT | Ultra-lightweight modular JS/SVG animations outside React | **Reference** (Motion already covers React) |
| **Lenis** (`lenis`) | MIT | Inertial smooth scrolling for marketing/landing pages | **Optional (Marketing sites only)** — avoid inside dense console dashboards |
| **Native Web APIs** | Built-in (`0 KB`) | **View Transitions API** (`document.startViewTransition`), **CSS Scroll-Driven Animations** (`animation-timeline: scroll()` / `view()`), **`@starting-style`**, **CSS Anchor Positioning** | **Adopt First** for progressive enhancement & zero-JS scroll progress bars |

### Motion & Component UI Libraries (Copy-Paste Reference Catalog)
| Library | Foundation | Signature Strength | What Kante Should Borrow |
|---|---|---|---|
| **coss ui** (Cal.com, evolved from Origin UI) | **Base UI + Tailwind CSS** | Closest architectural twin to Kante! Hundreds of refined app-level "particles" (input groups, dual calendars, timelines, command bars, dense sidebars) | **#1 Reference** — exact `@base-ui/react` composition patterns |
| **Motion Primitives** (`motion-primitives`) | Motion + Tailwind | Subtle *product UI* motion (text morph, animated tabs, sliding numbers, magnetic hover, morphing dialog, toolbar dynamic) | **#1 Motion Reference** — crisp, purposeful, non-gimmicky micro-interactions |
| **Animate UI** (`animate-ui.com`) | Radix/Base UI + Motion | Animated primitives + animated icon wrappers via CLI | Reference for spring timing & icon state choreography |
| **Dice UI** (`diceui.com`) | Accessible headless + Tailwind | Specialized complex widgets (File Upload, Sortable, Editable Grid, Color Picker, Angle Slider, Cropper) | Reference for missing complex form & upload widgets |
| **Cult UI** (`cult-ui.com`) | shadcn + Motion | Distinctive editorial cards, bento layouts, texture/grain surfaces, interactive toolbars | Inspiration for expressive cards & landing sections |
| **Magic UI** (`magicui.design`) | Motion + Tailwind | High-impact hero effects (bento grids, marquees, border beams, number tickers, confetti, globes) | Selective landing-page blocks (keep Swiss restraint — avoid glowing neon) |
| **Aceternity UI** | Motion + Tailwind | Dramatic 3D tilt, spotlights, scroll beams, floating docks | Reference for scroll showcases & dock interaction polish |

---

## 5. Icons & Animated Icons Ecosystems

### Static Icon Libraries
| Library | License | Count & Styles | Why It Matters |
|---|---|---|---|
| **Lucide** (`lucide-react`) | ISC | ~1,600+ clean `24×24` `2px` stroke icons | **Kante Core (Already Installed)** — best default consistency & tree-shaking |
| **Phosphor Icons** (`@phosphor-icons/react`) | MIT | ~1,500+ concepts × **6 weights** (`Thin`, `Light`, `Regular`, `Bold`, `Fill`, `Duotone`) | **Top Optional Upgrade** — `Bold` weight matches Swiss Neo-Brutalist `1.5px` ink borders & `Duotone` adds tactile depth without leaving Swiss monochrome |
| **Hugeicons** (`@hugeicons/react`) | MIT (Free set) | 4,000+ free (40k+ Pro) stroke/solid/duotone icons | Great when you need niche domain icons missing in Lucide |
| **Tabler Icons** (`@tabler/icons-react`) | MIT | ~5,800+ crisp stroke icons | Strong technical/dashboard coverage (tables, finance, hardware) |
| **Iconify** (`@iconify/react`) | MIT | Meta-registry uniting 200k+ icons across 150+ sets | Useful for docs/multi-brand icon pickers (avoid mixing styles in one app) |

### Animated Icon Libraries
| Library | Mechanism | License / Notes | Kante Verdict |
|---|---|---|---|
| **`lucide-animated`** (`pqoqubbw/icons`) | SVG + **Motion** (copy-paste TSX / shadcn CLI) | MIT — 350+ hand-crafted hover/state animated Lucide icons using the exact stack Kante already ships! | **#1 Recommended** — adopt pattern directly for `KanteAnimatedIcons` (`CheckMorph`, `BellRing`, `LockToggle`, `CopyCheck`, `TrashLid`, `SunMoon`, `SparklePop`, `UploadBounce`) |
| **Animate UI Icons** | SVG + Motion | Open-source registry, supports hover/inView/tap triggers | Secondary pattern reference |
| **UseAnimations** | Lottie JSON | Free MIT — crisp micro-animations (bookmark, radio, alert, menu-to-X) | **Avoid Lottie runtime bloat** for simple icons; recreate key motions in pure SVG + Motion |
| **Lordicon** | Lottie / JSON | Freemium (proprietary player / license caps on Pro) | **Skip** — heavier runtime and attribution/license friction |

**Recommended Kante Icon Architecture:**
1. Keep **`lucide-react`** as zero-churn default (`strokeWidth={2}` or `2.25` for crisp Neo-Brutalist weight).
2. Add an optional **`KanteAnimatedIcon`** starter pack (`packages/kante/icons/`) — 16–24 pure SVG + Motion copy-paste icons modeled on `lucide-animated` (`reducedMotionOverride`-aware, zero Lottie runtime).
3. Recommend **`@phosphor-icons/react`** (`weight="bold"` / `weight="duotone"`) in docs for teams wanting heavier industrial Swiss iconography.

---

## 6. Specialized App Primitives & Website Page Blocks

| Domain | Best-in-Class Library | License | Why Standard |
|---|---|---|---|
| **Command Palette (`⌘K` / `/`)** | **`cmdk`** | MIT | Accessible filtering, groups, async search, keyboard-first ergonomics |
| **Data Grids / Tables** | **`@tanstack/react-table`** | MIT | Headless sorting, filtering, pagination, resizing, selection, aggregation |
| **Virtualization (10k+ rows)** | **`@tanstack/react-virtual`** | MIT | Dynamic row/grid windowing paired seamlessly with TanStack Table |
| **Drag & Drop** | **`dnd-kit`** (React hooks) or **`@atlaskit/pragmatic-drag-and-drop`** (vanilla core, ultra-fast) | MIT / Apache-2.0 | Reorderable lists, kanban task boards, file sorting |
| **Split / Resizable Panes** | **`react-resizable-panels`** | MIT | IDE/dashboard layouts with keyboard resize & persistent sizes |
| **Carousels / Touch Sliders** | **`embla-carousel-react`** | MIT | Fluid native touch physics, RTL, infinite loops, zero jank |
| **Node / Workflow / Org Graphs** | **`@xyflow/react`** (XYFlow / React Flow) | MIT | Interactive org charts, budget flow maps, state machines |
| **Rich Text / Markdown Editor** | **`tiptap`** (ProseMirror) | MIT | Extensible slash-command document editors |
| **Syntax Highlighting** | **`shiki`** | MIT | VS Code grammar accuracy, light/dark dual themes, static/WASM friendly |
| **Form Validation & State** | **`zod`** + **`@tanstack/react-form`** or `react-hook-form` | MIT | Type-safe schema validation paired with `@base-ui/react/field` |

### High-Impact Website & App Page Blocks (Docs Gallery Expansion)
Beyond atomic components, modern design systems (shadcn Blocks, Tremor Blocks, coss ui) ship composable **multi-component recipes**:
1. **App Shells:** Sidebar + Topbar Console Shell, Mobile Bottom-Dock PWA Shell, Docs Shell with Scrollspy.
2. **Auth Flows:** Email/Password Gate, Access-Code + PIN Stepper Gate, Change Password Dialog.
3. **Dashboard Patterns:** KPI Bento Grid (Sparkline + NumberFlow), Filterable Data Ledger + Slide-Over Inspector Drawer, Activity Feed + Audit Diff Timeline.
4. **Settings Patterns:** Dirty-State Sticky Save Bar, Permission Matrix Grid, Theme Polarity / Accent / Motion Control Panel.
5. **Public / Marketing Patterns:** Split Hero, 4-Step Chamfered Flow, Dynamic FAQ Accordion, Comparison Matrix, Footer with Official Crests, 404 / Offline / Maintenance States.

---

## 7. Phased Kante Expansion Roadmap (`v0.4.0` → `v1.0.0`)

| Release | Theme | Components Added | New Core Deps | Effort |
|---|---|---|---|---|
| **`v0.4.0`** | **Core Base UI Wave (`0 deps`)** | `KanteButton`, `KanteCard`, `KanteInput`, `KanteTextarea`, `KantePasswordField`, `KanteField`/`Fieldset`, `KanteKbd`, `KanteSeparator`, `KanteCheckbox`(+Group), `KanteRadioGroup`, `KanteSegmentedControl`, `KanteSlider`, `KanteTabs`, `KanteAccordion`/`Collapsible`, `KanteDialog`, `KanteAlertDialog`, `KanteDropdownMenu`, `KanteTooltip`, `KantePopover`, `KanteAvatar`(+Group), `KanteProgress`, `KanteToast` (with Undo & Promise), `KanteCopyButton` | **0** (all already in `@base-ui/react@1.10.0`) | ~23 primitives |
| **`v0.5.0`** | **Loaders, Progress & Micro-Icons (`0 deps`)** | `KanteTopProgress`, `KanteRadialProgress`, `KanteLoader` (6 Swiss CSS/SVG kinetic loaders), `KanteSkeleton` presets, `KanteBanner`, `KanteBreadcrumb`, `KantePagination`, `KanteDescriptionList`, `KanteAnimatedIcons` (16 Motion SVG icons modeled on `lucide-animated`) | **0** | ~9 modules + icon pack |
| **`v0.6.0`** | **Tier 1 Micro-Charts & App Patterns** | `KanteSparkline`, `KanteBarList`, `KanteTracker`, `KanteHeatmap`, `KanteRadialGauge`, `KanteStatCard`, `KanteTimeline`, `KanteFilterBar`, `KanteFileDropzone`, `KanteDateRangePicker`, `KanteCalendar`, `KanteCombobox`, `KanteCommandPalette` | **0** core (`@number-flow/react` & `cmdk` documented as optional peers) | ~13 modules |
| **`v0.7.0`** | **Tier 2 Full Dataviz & Data Grids** | `KanteChartContainer`/`Tooltip`/`Legend` + `Bar`/`Line`/`Area`/`Donut`/`Composed` wrappers, `KanteDataGrid` (promoted from LevelUpSIDS), `KanteScrollArea`, `KanteContextMenu`, `KantePreviewCard`, `KanteDrawer` (drag-dismiss), `KanteTreeView` | Optional peers: `recharts`, `@tanstack/react-table`, `@tanstack/react-virtual` | ~8 modules |
| **`v1.0.0`** | **Blocks, CLI & Automated A11y QA** | 10+ copy-paste Page Blocks on `kante.levelupsids.bond`, full `registry.json` v4 covering all 50+ items, updated `llms.txt`, automated Playwright keyboard/contrast/overflow suite across Paper Light & Obsidian Dark | Dev-only Playwright | Full stable release |

---

## 8. Primary Sources & Official Documentation

- **Base UI (`@base-ui/react`):** https://base-ui.com/ (and installed `package.json` v1.10.0)
- **shadcn/ui Components & Charts:** https://ui.shadcn.com/docs/components · https://ui.shadcn.com/charts
- **coss ui (Cal.com / Base UI evolution of Origin UI):** https://coss.com/ · https://github.com/cosscom/coss
- **Motion (`motion/react`):** https://motion.dev/
- **GSAP (100% Free incl. plugins):** https://gsap.com/
- **Anime.js v4:** https://animejs.com/
- **Rive:** https://rive.app/
- **Lenis:** https://github.com/darkroomengineering/lenis
- **NumberFlow:** https://number-flow.barvian.me/
- **Lucide:** https://lucide.dev/
- **lucide-animated (`pqoqubbw/icons`):** https://lucide-animated.com/
- **Phosphor Icons:** https://phosphoricons.com/
- **Hugeicons:** https://hugeicons.com/
- **Tabler Icons:** https://tabler.io/icons
- **Animate UI:** https://animate-ui.com/
- **LDRS Loaders:** https://uiball.com/ldrs/
- **Material 3 Expressive Progress & Loading:** https://m3.material.io/components/progress-indicators/overview
- **Sonner:** https://sonner.emilkowal.ski/
- **Vaul:** https://vaul.emilkowal.ski/
- **BProgress:** https://github.com/imskyleen/bprogress
- **Recharts:** https://recharts.org/
- **Tremor Raw:** https://tremor.so/
- **Apache ECharts:** https://echarts.apache.org/
- **visx (Airbnb):** https://airbnb.io/visx/
- **Nivo:** https://nivo.rocks/
- **Observable Plot:** https://observablehq.com/plot/
- **Unovis:** https://unovis.dev/
- **TradingView Lightweight Charts:** https://www.tradingview.com/lightweight-charts/
- **cmdk:** https://cmdk.paco.me/
- **TanStack Table & Virtual:** https://tanstack.com/table · https://tanstack.com/virtual
- **dnd-kit:** https://dndkit.com/
- **Atlassian Pragmatic Drag & Drop:** https://atlassian.design/components/pragmatic-drag-and-drop/
- **react-resizable-panels:** https://github.com/bvaughn/react-resizable-panels
- **Embla Carousel:** https://www.embla-carousel.com/
- **XYFlow (React Flow):** https://reactflow.dev/
- **Motion Primitives:** https://motion-primitives.com/
- **Dice UI:** https://diceui.com/
- **Cult UI:** https://cult-ui.com/
- **Magic UI:** https://magicui.design/
- **Aceternity UI:** https://ui.aceternity.com/
