export type DocPageId =
  | 'overview'
  | 'colors'
  | 'typography'
  | 'motion'
  | 'stamp'
  | 'meter'
  | 'alert'
  | 'number-field'
  | 'pin-otp'
  | 'select'
  | 'date-picker'
  | 'time-picker'
  | 'navigation'
  | 'sheet'
  | 'toggle'
  | 'stepper'
  | 'empty-state'
  | 'tokens';

export type KanteAccent = 'gold' | 'cobalt' | 'emerald' | 'orange' | 'crimson';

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

export interface DocNavEntry {
  id: DocPageId;
  title: string;
  section: 'Getting Started' | 'Foundations' | 'Components' | 'Reference';
  description: string;
  keywords: string[];
  badge?: string;
}

export const DOC_PAGES: DocNavEntry[] = [
  {
    id: 'overview',
    title: 'Overview & Philosophy',
    section: 'Getting Started',
    description: 'Design manifesto, quick start, 12-system benchmarks, and AI-ready links.',
    keywords: ['home', 'intro', 'install', 'start', 'benchmark', 'swiss', 'neo-brutalism'],
  },
  {
    id: 'colors',
    title: 'Colors & Polarity',
    section: 'Foundations',
    description: '12-step OKLCH Paper Light and Obsidian Dark scales, 5 Swiss inks, and WCAG grades.',
    keywords: ['oklch', 'theme', 'dark', 'light', 'palette', 'wcag', 'contrast', 'gold', 'accent'],
    badge: 'v0.3',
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
    badge: 'v0.3',
  },
  {
    id: 'stamp',
    title: 'Stamp & SwatchLabel',
    section: 'Components',
    description: 'Sharp 4px monospace status stamps and box-free 8x8 square index swatches.',
    keywords: ['badge', 'pill', 'tag', 'label', 'status', 'indicator'],
  },
  {
    id: 'meter',
    title: 'Meter',
    section: 'Components',
    description: 'Segmented architectural progress gauge with vertical dividers and ARIA semantics.',
    keywords: ['progress', 'bar', 'gauge', 'budget', 'allocation'],
  },
  {
    id: 'alert',
    title: 'Alert',
    section: 'Components',
    description: 'Inline semantic notice banners for info, success, warning, and danger states.',
    keywords: ['banner', 'notice', 'callout', 'warning', 'error', 'status'],
  },
  {
    id: 'number-field',
    title: 'NumberField',
    section: 'Components',
    description: 'Null-safe Base UI numeric input where Backspace clears 0 cleanly.',
    keywords: ['input', 'currency', 'amount', 'backspace', 'zero', 'decimal', 'stepper'],
    badge: 'New',
  },
  {
    id: 'pin-otp',
    title: 'PinOtp',
    section: 'Components',
    description: 'Tactile 4-digit PIN and 6-character alphanumeric OTP entry with spring pop.',
    keywords: ['otp', 'pin', 'code', 'access', 'verification', 'password'],
  },
  {
    id: 'select',
    title: 'Select',
    section: 'Components',
    description: 'Popover dropdown or searchable bottom-sheet select with 2-line rows.',
    keywords: ['dropdown', 'picker', 'menu', 'search', 'combobox'],
  },
  {
    id: 'date-picker',
    title: 'DatePicker',
    section: 'Components',
    description: '6×7 calendar grid with Calendar/Input toggle and quick PHT date presets.',
    keywords: ['calendar', 'date', 'schedule', 'deadline'],
  },
  {
    id: 'time-picker',
    title: 'TimePicker',
    section: 'Components',
    description: '12-hour PHT event window picker with presets and custom range builder.',
    keywords: ['time', 'clock', 'pht', 'window', 'hours'],
  },
  {
    id: 'navigation',
    title: 'Navigation',
    section: 'Components',
    description: 'KanteAppBar, KanteFloatingDock, and KanteRailNav with shared layoutId springs.',
    keywords: ['appbar', 'dock', 'rail', 'sidebar', 'tabs', 'header'],
  },
  {
    id: 'sheet',
    title: 'Sheet',
    section: 'Components',
    description: 'Base UI Dialog bottom/side drawer with inline isDirty discard confirmation guard.',
    keywords: ['modal', 'drawer', 'dialog', 'dirty', 'unsaved', 'confirm'],
    badge: 'Upgraded',
  },
  {
    id: 'toggle',
    title: 'Toggle',
    section: 'Components',
    description: 'Crisp square-thumb switch built on Base UI Switch with spatial spring snap.',
    keywords: ['switch', 'boolean', 'checkbox', 'setting'],
    badge: 'New',
  },
  {
    id: 'stepper',
    title: 'Stepper',
    section: 'Components',
    description: 'Responsive Swiss multi-step progress track for checkout, forms, and onboarding.',
    keywords: ['steps', 'wizard', 'workflow', 'progress'],
    badge: 'New',
  },
  {
    id: 'empty-state',
    title: 'EmptyState',
    section: 'Components',
    description: 'Chamfered icon tile placeholder with dashed Swiss framing and action slot.',
    keywords: ['blank', 'zero', 'placeholder', 'no-data'],
    badge: 'New',
  },
  {
    id: 'tokens',
    title: 'Tokens & AI Reference',
    section: 'Reference',
    description: 'Searchable DTCG token directory plus live llms.txt and registry.json previews.',
    keywords: ['css', 'variables', 'dtcg', 'json', 'llms', 'registry', 'shadcn', 'agent'],
    badge: 'v0.3',
  },
];

export const DOC_SECTIONS: Array<DocNavEntry['section']> = [
  'Getting Started',
  'Foundations',
  'Components',
  'Reference',
];

export function isDocPageId(value: string | null): value is DocPageId {
  return DOC_PAGES.some((p) => p.id === value);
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
  { step: 9, role: 'Solid accent / structural', lightHex: '#475569', lightOklch: 'oklch(0.456 0.028 258)', darkHex: '#F5C518', darkOklch: 'oklch(0.840 0.168 90)', badge: 'Edge' },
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
  { name: '--kante-border', tier: 'Semantic', light: '#121826', dark: 'var(--kante-accent)', note: '1.5px crisp structural edge' },
  { name: '--kante-divider', tier: 'Semantic', light: 'rgba(18,24,38,0.14)', dark: 'rgba(244,241,232,0.14)', note: '1px table & row hairline' },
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
  { name: '--kante-shadow-sm', tier: 'Elevation', light: '2px 2px 0 #121826', dark: '2px 2px 0 #000000', note: 'Buttons & small cards' },
  { name: '--kante-shadow-md', tier: 'Elevation', light: '3px 3px 0 #121826', dark: '3px 3px 0 #000000', note: 'Cards & floating dock' },
  { name: '--kante-shadow-lg', tier: 'Elevation', light: '4px 4px 0 #121826', dark: '4px 4px 0 #000000', note: 'Modals, popovers & sheets' },
];
