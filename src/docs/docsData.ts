export type DocPageId =
  | 'overview'
  | 'crew-lab'
  | 'workspace-lab'
  | 'colors'
  | 'typography'
  | 'motion'
  | 'button'
  | 'card-avatar'
  | 'stamp'
  | 'forms'
  | 'choice-controls'
  | 'number-field'
  | 'pin-otp'
  | 'select'
  | 'combobox-upload'
  | 'date-picker'
  | 'time-picker'
  | 'toggle'
  | 'navigation'
  | 'disclosure'
  | 'dialogs'
  | 'sheet'
  | 'menus-tooltips'
  | 'wayfinding'
  | 'stepper'
  | 'command-palette'
  | 'meter'
  | 'progress-loaders'
  | 'skeleton-banner'
  | 'alert-toast'
  | 'animated-icons'
  | 'empty-state'
  | 'micro-charts'
  | 'recharts-suite'
  | 'data-grid'
  | 'timeline-calendar'
  | 'blocks'
  | 'tokens';

export type KanteAccent = 'gold' | 'cobalt' | 'emerald' | 'orange' | 'crimson';
export type KanteSurfaceMode = 'expressive' | 'workspace';
export type KanteCanvasMaterial = 'paper' | 'stone' | 'chalk' | 'swiss';

export interface CanvasPreset {
  id: KanteCanvasMaterial;
  label: string;
  shortLabel: string;
  hex: string;
  surfaceHex: string;
  subtleHex: string;
  borderHex: string;
  inspiration: string;
  recommended?: boolean;
}

export const CANVAS_PRESETS: CanvasPreset[] = [
  {
    id: 'paper',
    label: 'Warm Paper',
    shortLabel: 'Paper',
    hex: '#F7F5EE',
    surfaceHex: '#FFFFFF',
    subtleHex: '#F2EFE6',
    borderHex: '#D6D1C4',
    inspiration: 'Current Kante editorial stationery',
  },
  {
    id: 'stone',
    label: 'Braun Stone',
    shortLabel: 'Stone',
    hex: '#F3F3F1',
    surfaceHex: '#FFFFFF',
    subtleHex: '#EAEAE6',
    borderHex: '#D5D5CF',
    inspiration: 'Dieter Rams / Teenage Engineering — Recommended with CIDS Gold',
    recommended: true,
  },
  {
    id: 'chalk',
    label: 'Cool Chalk',
    shortLabel: 'Chalk',
    hex: '#F2F4F7',
    surfaceHex: '#FFFFFF',
    subtleHex: '#E8EDF3',
    borderHex: '#CFD7E2',
    inspiration: 'Stripe / Fluent 2 anodized aluminum',
  },
  {
    id: 'swiss',
    label: 'Swiss White',
    shortLabel: 'Swiss',
    hex: '#FFFFFF',
    surfaceHex: '#FFFFFF',
    subtleHex: '#F6F7F9',
    borderHex: '#D8DEE6',
    inspiration: 'Vercel Geist / Pure Swiss print grid + sunken trays',
  },
];

export interface AccentPreset {
  id: KanteAccent;
  label: string;
  hex: string;
  fg: string;
  role: string;
}

export const ACCENT_PRESETS: AccentPreset[] = [
  { id: 'gold', label: 'Gold', hex: '#F5C518', fg: '#121826', role: 'Primary brand & focus' },
  { id: 'cobalt', label: 'Cobalt', hex: '#2563EB', fg: '#FFFFFF', role: 'Informational & links' },
  { id: 'emerald', label: 'Emerald', hex: '#047857', fg: '#FFFFFF', role: 'Positive & cleared' },
  { id: 'orange', label: 'Orange', hex: '#EA580C', fg: '#FFFFFF', role: 'Warning & pending' },
  { id: 'crimson', label: 'Crimson', hex: '#9F1239', fg: '#FFFFFF', role: 'Danger & overdue' },
];

export type DocSectionName =
  | 'Getting Started'
  | 'Foundations'
  | 'Core & Forms'
  | 'Overlays & Navigation'
  | 'Progress, Icons & Feedback'
  | 'Charts & Data'
  | 'Blocks & Reference';

export interface DocNavEntry {
  id: DocPageId;
  title: string;
  section: DocSectionName;
  description: string;
  keywords: string[];
  badge?: string;
}

export const DOC_PAGES: DocNavEntry[] = [
  {
    id: 'overview',
    title: 'Overview & Philosophy',
    section: 'Getting Started',
    description: 'Design manifesto, dual surface modes, quick start, and AI-ready links.',
    keywords: ['home', 'intro', 'install', 'start', 'benchmark', 'swiss', 'neo-brutalism', 'v2', 'v3'],
  },
  {
    id: 'crew-lab',
    title: 'Crew UI Lab (3 Versions)',
    section: 'Getting Started',
    description: 'Compare SIDS Modules (branded LevelUpSIDS), Hardware HUD (Devlets), and Riso Print (free300) with Committee Fund transparency, clean dock, and floating Claim Volts pill.',
    keywords: ['crew', 'modules', 'sids', 'devlets', 'nothing', 'riso', 'free300', 'hud', 'bank', 'fund', 'receipt', 'podium', 'leaderboard', 'dock', 'claim', 'volts', 'heatmap', 'doto', 'bricolage', 'v3', 'v3.1'],
    badge: 'v3.1',
  },
  {
    id: 'workspace-lab',
    title: 'Dashboard & Material Lab',
    section: 'Getting Started',
    description: 'Compare Expressive vs. Workspace modes, 4 light canvases, and Matte Slate PCB Dark Mode live.',
    keywords: ['dashboard', 'workspace', 'expressive', 'canvas', 'stone', 'chalk', 'paper', 'swiss', 'dark', 'console', 'lab', 'compare', 'v2'],
    badge: 'v2.0',
  },
  {
    id: 'colors',
    title: 'Colors & Polarity',
    section: 'Foundations',
    description: '4 light canvases, 12-step OKLCH Matte Slate PCB Dark scale, 5 Swiss inks, and WCAG grades.',
    keywords: ['oklch', 'theme', 'dark', 'light', 'palette', 'wcag', 'contrast', 'gold', 'accent', 'stone', 'chalk', 'paper'],
  },
  {
    id: 'typography',
    title: 'Typography & Radii',
    section: 'Foundations',
    description: 'Space Grotesk, Inter, JetBrains Mono tabular-nums, 4px grid, and concentric corners.',
    keywords: ['font', 'spacing', 'radius', 'concentric', 'chamfer', 'scale', 'tabular'],
  },
  {
    id: 'motion',
    title: 'Motion Physics',
    section: 'Foundations',
    description: 'Interactive Spatial vs. Effects spring sandbox with reduced-motion toggle.',
    keywords: ['spring', 'animation', 'transition', 'spatial', 'effects', 'reduced'],
  },
  // Core & Forms
  {
    id: 'button',
    title: 'Button & CopyButton',
    section: 'Core & Forms',
    description: 'Base UI buttons with 6 Swiss variants, ButtonGroup, loading state, and CopyButton.',
    keywords: ['button', 'cta', 'action', 'group', 'copy', 'loading', 'kbd'],
    badge: 'New',
  },
  {
    id: 'card-avatar',
    title: 'Card, Avatar & Layout',
    section: 'Core & Forms',
    description: 'KanteCard slots, Avatar, AvatarGroup, Kbd, Separator, and ScrollArea primitives.',
    keywords: ['card', 'avatar', 'stack', 'kbd', 'separator', 'divider', 'scroll'],
    badge: 'New',
  },
  {
    id: 'stamp',
    title: 'Stamp & SwatchLabel',
    section: 'Core & Forms',
    description: 'Sharp 4px monospace status stamps and box-free 8×8 square index swatches.',
    keywords: ['badge', 'pill', 'tag', 'label', 'status', 'indicator'],
  },
  {
    id: 'forms',
    title: 'Field, Input & Password',
    section: 'Core & Forms',
    description: 'KanteField, Input, InputGroup, Textarea with count, and PasswordField strength meter.',
    keywords: ['input', 'form', 'field', 'textarea', 'password', 'group', 'prefix', 'suffix'],
    badge: 'New',
  },
  {
    id: 'choice-controls',
    title: 'Checkbox, Radio & Slider',
    section: 'Core & Forms',
    description: 'Base UI Checkbox, RadioGroup, spring SegmentedControl, and Slider range control.',
    keywords: ['checkbox', 'radio', 'segmented', 'slider', 'range', 'choice'],
    badge: 'New',
  },
  {
    id: 'number-field',
    title: 'NumberField',
    section: 'Core & Forms',
    description: 'Null-safe Base UI numeric input where Backspace clears 0 cleanly.',
    keywords: ['input', 'currency', 'amount', 'backspace', 'zero', 'decimal', 'stepper'],
  },
  {
    id: 'pin-otp',
    title: 'PinOtp',
    section: 'Core & Forms',
    description: 'Tactile 4-digit PIN and 6-character alphanumeric OTP entry with spring pop.',
    keywords: ['otp', 'pin', 'code', 'access', 'verification', 'password'],
  },
  {
    id: 'select',
    title: 'Select',
    section: 'Core & Forms',
    description: 'Popover dropdown or searchable bottom-sheet select with 2-line rows.',
    keywords: ['dropdown', 'picker', 'menu', 'search'],
  },
  {
    id: 'combobox-upload',
    title: 'Combobox & FileDropzone',
    section: 'Core & Forms',
    description: 'Searchable Base UI Combobox and drag-and-drop receipt/CSV FileDropzone.',
    keywords: ['combobox', 'autocomplete', 'upload', 'dropzone', 'file', 'receipt'],
    badge: 'New',
  },
  {
    id: 'date-picker',
    title: 'DatePicker',
    section: 'Core & Forms',
    description: '6×7 calendar grid with Calendar/Input toggle and quick PHT date presets.',
    keywords: ['calendar', 'date', 'schedule', 'deadline'],
  },
  {
    id: 'time-picker',
    title: 'TimePicker',
    section: 'Core & Forms',
    description: '12-hour PHT event window picker with presets and custom range builder.',
    keywords: ['time', 'clock', 'pht', 'window', 'hours'],
  },
  {
    id: 'toggle',
    title: 'Toggle',
    section: 'Core & Forms',
    description: 'Crisp square-thumb switch built on Base UI Switch with spatial spring snap.',
    keywords: ['switch', 'boolean', 'setting'],
  },
  // Overlays & Navigation
  {
    id: 'navigation',
    title: 'AppBar, Dock & RailNav',
    section: 'Overlays & Navigation',
    description: 'KanteAppBar, KanteFloatingDock, and KanteRailNav with shared layoutId springs.',
    keywords: ['appbar', 'dock', 'rail', 'sidebar', 'header', 'nav'],
  },
  {
    id: 'disclosure',
    title: 'Tabs, Accordion & Collapsible',
    section: 'Overlays & Navigation',
    description: 'Boxed/underline Base UI Tabs, Swiss indexed Accordion, and Collapsible panels.',
    keywords: ['tabs', 'accordion', 'faq', 'collapsible', 'disclosure'],
    badge: 'New',
  },
  {
    id: 'dialogs',
    title: 'Dialog, AlertDialog & Drawer',
    section: 'Overlays & Navigation',
    description: 'Accessible modal dialogs, destructive confirmation alerts, and swipeable Drawer.',
    keywords: ['dialog', 'modal', 'alert-dialog', 'confirm', 'drawer', 'swipe'],
    badge: 'New',
  },
  {
    id: 'sheet',
    title: 'Sheet',
    section: 'Overlays & Navigation',
    description: 'Base UI Dialog bottom/side drawer with inline isDirty discard confirmation guard.',
    keywords: ['modal', 'drawer', 'dialog', 'dirty', 'unsaved', 'confirm'],
  },
  {
    id: 'menus-tooltips',
    title: 'Menus, Popover & Tooltip',
    section: 'Overlays & Navigation',
    description: 'DropdownMenu, ContextMenu, Tooltip, Popover, and hover PreviewCard.',
    keywords: ['menu', 'dropdown', 'context', 'tooltip', 'popover', 'hover', 'preview'],
    badge: 'New',
  },
  {
    id: 'wayfinding',
    title: 'Breadcrumb, Pagination & Tree',
    section: 'Overlays & Navigation',
    description: 'Breadcrumb, responsive Pagination, DescriptionList, and expandable TreeView.',
    keywords: ['breadcrumb', 'pagination', 'tree', 'description-list', 'dl', 'folder'],
    badge: 'New',
  },
  {
    id: 'stepper',
    title: 'Stepper',
    section: 'Overlays & Navigation',
    description: 'Responsive Swiss multi-step progress track for checkout, forms, and onboarding.',
    keywords: ['steps', 'wizard', 'workflow', 'progress'],
  },
  {
    id: 'command-palette',
    title: 'CommandPalette',
    section: 'Overlays & Navigation',
    description: 'Keyboard-driven Cmd+K command launcher grouped by action category.',
    keywords: ['command', 'cmd', 'ctrl', 'k', 'search', 'palette', 'spotlight'],
    badge: 'New',
  },
  // Progress, Icons & Feedback
  {
    id: 'meter',
    title: 'Meter',
    section: 'Progress, Icons & Feedback',
    description: 'Segmented architectural progress gauge with vertical dividers and ARIA semantics.',
    keywords: ['progress', 'bar', 'gauge', 'budget', 'allocation'],
  },
  {
    id: 'progress-loaders',
    title: 'Progress & Kinetic Loaders',
    section: 'Progress, Icons & Feedback',
    description: 'Linear, indeterminate, stepped, radial progress, top bar, and 6 Swiss SVG loaders.',
    keywords: ['progress', 'loader', 'spinner', 'radial', 'indeterminate', 'top-bar', 'hex'],
    badge: 'New',
  },
  {
    id: 'skeleton-banner',
    title: 'Skeleton & Banner',
    section: 'Progress, Icons & Feedback',
    description: 'Architectural loading skeletons (line/card/kpi/table) and dismissible top banners.',
    keywords: ['skeleton', 'placeholder', 'shimmer', 'banner', 'announcement'],
    badge: 'New',
  },
  {
    id: 'alert-toast',
    title: 'Alert & Toast Queue',
    section: 'Progress, Icons & Feedback',
    description: 'Inline semantic alerts plus Base UI Toast queue with Undo actions and promises.',
    keywords: ['alert', 'toast', 'notification', 'snackbar', 'undo', 'promise'],
    badge: 'New',
  },
  {
    id: 'animated-icons',
    title: 'Animated Icons (16)',
    section: 'Progress, Icons & Feedback',
    description: '16 pure-SVG + Motion interactive icons with zero Lottie runtime overhead.',
    keywords: ['icon', 'animated', 'svg', 'motion', 'lucide', 'hover', 'micro-interaction'],
    badge: '16',
  },
  {
    id: 'empty-state',
    title: 'EmptyState',
    section: 'Progress, Icons & Feedback',
    description: 'Chamfered icon tile placeholder with dashed Swiss framing and action slot.',
    keywords: ['blank', 'zero', 'placeholder', 'no-data'],
  },
  // Charts & Data
  {
    id: 'micro-charts',
    title: 'Micro-Charts (0 Deps)',
    section: 'Charts & Data',
    description: 'Zero-dependency SVG Sparkline, BarList, Tracker, Heatmap, RadialGauge & StatCard.',
    keywords: ['sparkline', 'barlist', 'tracker', 'uptime', 'heatmap', 'gauge', 'kpi', 'stat'],
    badge: 'New',
  },
  {
    id: 'recharts-suite',
    title: 'Recharts v3 Suite',
    section: 'Charts & Data',
    description: 'Swiss 5-ink Bar, Line, Area, Donut, and Composed charts with custom tooltips.',
    keywords: ['chart', 'graph', 'recharts', 'bar', 'line', 'area', 'donut', 'pie', 'composed'],
    badge: 'v1.0',
  },
  {
    id: 'data-grid',
    title: 'DataGrid & FilterBar',
    section: 'Charts & Data',
    description: 'TanStack Table v9 grid with search, sort, selection, CSV export, and mobile cards.',
    keywords: ['table', 'datagrid', 'tanstack', 'sort', 'filter', 'csv', 'pagination', 'chips'],
    badge: 'v1.0',
  },
  {
    id: 'timeline-calendar',
    title: 'Timeline, Calendar & Code',
    section: 'Charts & Data',
    description: 'Audit activity Timeline, DiffPill, Calendar, DateRangePicker, and KanteCodeBlock.',
    keywords: ['timeline', 'audit', 'diff', 'calendar', 'date-range', 'code'],
    badge: 'New',
  },
  // Blocks & Reference
  {
    id: 'blocks',
    title: 'Page Blocks (7)',
    section: 'Blocks & Reference',
    description: 'Copy-and-own Console Dashboard Showcase, Auth, KPI Bento, Settings, Hero, Pricing & Error blocks.',
    keywords: ['blocks', 'templates', 'dashboard', 'console', 'auth', 'bento', 'settings', 'hero', 'pricing', 'error'],
    badge: '7',
  },
  {
    id: 'tokens',
    title: 'Tokens & AI Reference',
    section: 'Blocks & Reference',
    description: 'Searchable DTCG token directory plus live llms.txt and registry.json previews.',
    keywords: ['css', 'variables', 'dtcg', 'json', 'llms', 'registry', 'shadcn', 'agent'],
    badge: 'v2.0',
  },
];

export const DOC_SECTIONS: DocSectionName[] = [
  'Getting Started',
  'Foundations',
  'Core & Forms',
  'Overlays & Navigation',
  'Progress, Icons & Feedback',
  'Charts & Data',
  'Blocks & Reference',
];

export function isDocPageId(value: string | null): value is DocPageId {
  return DOC_PAGES.some((p) => p.id === value);
}

export function normalizeDocPageId(value: string | null): DocPageId {
  if (value === 'alert') return 'alert-toast';
  return isDocPageId(value) ? value : 'overview';
}

export interface NeutralStep {
  step: number;
  role: string;
  lightHex: string;
  lightOklch: string;
  darkHex: string;
  darkOklch: string;
  badge?: string;
}

export const NEUTRAL_SCALE: NeutralStep[] = [
  { step: 1, role: 'App canvas', lightHex: '#F7F5EE', lightOklch: 'oklch(0.971 0.011 94)', darkHex: '#0E1117', darkOklch: 'oklch(0.178 0.014 260)' },
  { step: 2, role: 'Raised card / surface', lightHex: '#FFFFFF', lightOklch: 'oklch(1.000 0.000 0)', darkHex: '#161B26', darkOklch: 'oklch(0.222 0.019 262)' },
  { step: 3, role: 'Subtle container', lightHex: '#F2EFE6', lightOklch: 'oklch(0.952 0.013 92)', darkHex: '#1D2433', darkOklch: 'oklch(0.262 0.022 262)' },
  { step: 4, role: 'Interactive hover', lightHex: '#EAE6DB', lightOklch: 'oklch(0.924 0.014 91)', darkHex: '#252E42', darkOklch: 'oklch(0.305 0.024 262)' },
  { step: 5, role: 'Interactive active', lightHex: '#E0DBCE', lightOklch: 'oklch(0.892 0.016 90)', darkHex: '#2E3952', darkOklch: 'oklch(0.348 0.026 262)' },
  { step: 6, role: 'Hairline divider', lightHex: '#CBD0D8', lightOklch: 'oklch(0.842 0.014 256)', darkHex: '#3B465E', darkOklch: 'oklch(0.385 0.022 260)' },
  { step: 7, role: 'Secondary border', lightHex: '#9AA3B2', lightOklch: 'oklch(0.734 0.018 258)', darkHex: '#55627A', darkOklch: 'oklch(0.478 0.022 258)' },
  { step: 8, role: 'Control border / muted icon', lightHex: '#6E7A8D', lightOklch: 'oklch(0.588 0.022 258)', darkHex: '#75829A', darkOklch: 'oklch(0.585 0.020 256)' },
  { step: 9, role: 'Solid accent / structural', lightHex: '#475569', lightOklch: 'oklch(0.456 0.028 258)', darkHex: '#F5C518', darkOklch: 'oklch(0.840 0.168 90)', badge: 'Trace' },
  { step: 10, role: 'Solid accent hover', lightHex: '#334155', lightOklch: 'oklch(0.382 0.030 260)', darkHex: '#FACC15', darkOklch: 'oklch(0.875 0.164 93)' },
  { step: 11, role: 'Secondary ink', lightHex: '#475569', lightOklch: 'oklch(0.415 0.027 258)', darkHex: '#94A3B8', darkOklch: 'oklch(0.715 0.020 256)', badge: 'AA' },
  { step: 12, role: 'Primary ink & hard edge', lightHex: '#121826', lightOklch: 'oklch(0.208 0.029 262)', darkHex: '#F4F1E8', darkOklch: 'oklch(0.958 0.013 91)', badge: 'AAA' },
];

export interface TokenRow {
  name: string;
  tier: 'Primitive' | 'Semantic' | 'Accent' | 'Geometry' | 'Elevation';
  light: string;
  dark: string;
  note: string;
}

export const TOKEN_DIRECTORY: TokenRow[] = [
  ...NEUTRAL_SCALE.map((s) => ({
    name: `--kante-neutral-${s.step}`,
    tier: 'Primitive' as const,
    light: s.lightOklch,
    dark: s.darkOklch,
    note: s.role,
  })),
  { name: '--kante-paper', tier: 'Semantic', light: '#F7F5EE', dark: '#0E1117', note: 'Alias: --kante-bg-canvas' },
  { name: '--kante-surface', tier: 'Semantic', light: '#FFFFFF', dark: '#161B26', note: 'Alias: --kante-bg-surface' },
  { name: '--kante-surface-subtle', tier: 'Semantic', light: '#F2EFE6', dark: '#1D2433', note: 'Alias: --kante-bg-subtle' },
  { name: '--kante-ink', tier: 'Semantic', light: '#121826', dark: '#F4F1E8', note: 'Alias: --kante-fg-default (AAA)' },
  { name: '--kante-ink-muted', tier: 'Semantic', light: '#475569', dark: '#94A3B8', note: 'Alias: --kante-fg-muted (AA)' },
  { name: '--kante-border', tier: 'Semantic', light: '#121826 (exp) / #D6D1C4 (ws)', dark: 'rgba(244,241,232,0.26) / 0.12', note: 'Mode-aware structural edge (never neon yellow)' },
  { name: '--kante-workspace-border', tier: 'Semantic', light: 'Canvas-matched hairline', dark: 'rgba(244,241,232,0.12)', note: 'Quiet 1px edge in Workspace mode' },
  { name: '--kante-edge-width', tier: 'Geometry', light: '1.5px (exp) / 1px (ws)', dark: '1.5px (exp) / 1px (ws)', note: 'Dual-mode border width token' },
  { name: '--kante-divider', tier: 'Semantic', light: 'rgba(18,24,38,0.10–0.12)', dark: 'rgba(244,241,232,0.10)', note: '1px table & row hairline' },
  { name: '--kante-gold', tier: 'Accent', light: '#F5C518', dark: '#F5C518', note: 'Primary CIDS Gold (ink fg)' },
  { name: '--kante-cobalt', tier: 'Accent', light: '#2563EB', dark: '#2563EB', note: 'Informational blue (white fg)' },
  { name: '--kante-emerald', tier: 'Accent', light: '#047857', dark: '#047857', note: 'Cleared / positive (white fg)' },
  { name: '--kante-orange', tier: 'Accent', light: '#EA580C', dark: '#EA580C', note: 'Warning / pending (white fg)' },
  { name: '--kante-crimson', tier: 'Accent', light: '#9F1239', dark: '#9F1239', note: 'Danger / overdue (white fg)' },
  { name: '--kante-accent', tier: 'Accent', light: 'var(--kante-gold)', dark: 'var(--kante-gold)', note: 'Swapped via [data-accent]' },
  { name: '--kante-accent-fg', tier: 'Accent', light: '#121826', dark: '#121826', note: 'Contrast-safe foreground on accent' },
  { name: '--kante-accent-ring', tier: 'Accent', light: 'var(--kante-gold)', dark: 'var(--kante-gold)', note: 'Single 3px focus ring color' },
  { name: '--kante-radius-swatch', tier: 'Geometry', light: '2px', dark: '2px', note: '8×8px index swatches' },
  { name: '--kante-radius-stamp', tier: 'Geometry', light: '4px', dark: '4px', note: 'Stamps & segmented meters' },
  { name: '--kante-radius-control', tier: 'Geometry', light: '8px', dark: '8px', note: 'Buttons, inputs & rail items' },
  { name: '--kante-radius-card', tier: 'Geometry', light: '10px', dark: '10px', note: 'Cards, sheets & dock inner pill' },
  { name: '--kante-radius-dock', tier: 'Geometry', light: '16px', dark: '16px', note: 'Floating pill dock (16 - 6 = 10)' },
  { name: '--kante-shadow-sm', tier: 'Elevation', light: '2px 2px 0 #121826', dark: '2px 2px 0 #000000', note: 'Buttons & small cards (Expressive)' },
  { name: '--kante-shadow-md', tier: 'Elevation', light: '3px 3px 0 #121826', dark: '3px 3px 0 #000000', note: 'Cards & floating dock (Expressive)' },
  { name: '--kante-shadow-lg', tier: 'Elevation', light: '4px 4px 0 #121826', dark: '4px 4px 0 #000000', note: 'Modals, popovers & sheets' },
  { name: '--kante-surface-shadow-sm', tier: 'Elevation', light: 'shadow-sm (exp) / none (ws)', dark: 'shadow-sm (exp) / none (ws)', note: 'Zero resting shadow in Workspace mode' },
  { name: '--kante-surface-shadow-md', tier: 'Elevation', light: 'shadow-md (exp) / none (ws)', dark: 'shadow-md (exp) / none (ws)', note: 'Zero resting shadow in Workspace mode' },
  { name: '--kante-cta-shadow', tier: 'Elevation', light: '2px (exp) / 1.5px (ws)', dark: '2px (exp) / none (ws)', note: 'Preserves tactile punch on primary CTAs' },
  { name: '--kante-overlay-shadow', tier: 'Elevation', light: '4px (exp) / 3px soft (ws)', dark: '4px (exp) / soft blur (ws)', note: 'Drawers, dialogs & chart tooltips' },
];
