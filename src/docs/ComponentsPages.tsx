import { useState, type ReactNode } from 'react';
import {
  Bell,
  CalendarCheck,
  CheckSquare,
  FolderOpen,
  Home,
  Layers,
  Menu,
  Plus,
} from 'lucide-react';
import {
  KanteAlert,
  KanteAppBar,
  KanteDatePicker,
  KanteEmptyState,
  KanteFloatingDock,
  KanteMeter,
  KanteNumberField,
  KantePinOtp,
  KanteRailNav,
  KanteSelect,
  KanteSheet,
  KanteStamp,
  KanteStepper,
  KanteSwatchLabel,
  KanteTimePicker,
  KanteToggle,
  type KanteNavItem,
} from '../../packages/kante/components';
import { CodeBlock, PropsTable, type PropRow } from './CodeBlock';
import type { DocPageId } from './docsData';

function ComponentDocLayout({
  title,
  stamps,
  summary,
  preview,
  code,
  codeLabel,
  propsRows,
  notes,
}: {
  title: string;
  stamps: Array<{ label: string; tone?: 'gold' | 'cobalt' | 'emerald' | 'orange' | 'crimson' | 'slate' }>;
  summary: string;
  preview: ReactNode;
  code: string;
  codeLabel: string;
  propsRows: PropRow[];
  notes: string[];
}) {
  return (
    <div className="space-y-8">
      <section className="space-y-3">
        <div className="flex flex-wrap items-center gap-2">
          <KanteStamp tone="gold">Component</KanteStamp>
          {stamps.map((s) => (
            <KanteStamp key={s.label} tone={s.tone ?? 'cobalt'} showPip={false}>
              {s.label}
            </KanteStamp>
          ))}
        </div>
        <h1 className="font-display text-[30px] font-bold tracking-[-0.03em] sm:text-[38px]">
          {title}
        </h1>
        <p className="max-w-2xl text-[14.5px] leading-relaxed text-[var(--kante-ink-muted)]">
          {summary}
        </p>
      </section>

      <section className="space-y-2.5">
        <h2 className="font-display text-[18px] font-bold">Live Preview</h2>
        <div className="kante-card min-w-0 max-w-full p-5 sm:p-6">{preview}</div>
      </section>

      <section className="space-y-2.5">
        <h2 className="font-display text-[18px] font-bold">Usage</h2>
        <CodeBlock code={code} label={codeLabel} language="tsx" />
      </section>

      <section className="space-y-2.5">
        <h2 className="font-display text-[18px] font-bold">Props API</h2>
        <PropsTable rows={propsRows} />
      </section>

      <section className="space-y-2.5">
        <h2 className="font-display text-[18px] font-bold">Accessibility &amp; Invariants</h2>
        <div className="rounded-[10px] border border-[var(--kante-divider)] bg-[var(--kante-surface-subtle)] p-4">
          <ul className="m-0 list-disc space-y-1.5 pl-5 text-[13px] leading-relaxed text-[var(--kante-ink-muted)]">
            {notes.map((n) => (
              <li key={n}>{n}</li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}

const DEMO_NAV_ITEMS: KanteNavItem[] = [
  { key: 'home', label: 'Home', icon: <Home size={18} aria-hidden="true" /> },
  { key: 'tasks', label: 'Tasks', icon: <CheckSquare size={18} aria-hidden="true" /> },
  { key: 'attendance', label: 'Attend', icon: <CalendarCheck size={18} aria-hidden="true" /> },
  { key: 'alerts', label: 'Alerts', icon: <Bell size={18} aria-hidden="true" />, badge: 3 },
  { key: 'more', label: 'More', icon: <Menu size={18} aria-hidden="true" /> },
];

const DEMO_TAB_TITLES: Record<string, string> = {
  home: 'Home',
  tasks: 'Tasks',
  attendance: 'Attendance',
  alerts: 'Alerts',
  more: 'More',
};

function StampDoc() {
  const [tone, setTone] = useState<'gold' | 'cobalt' | 'emerald' | 'orange' | 'crimson' | 'ink'>('emerald');
  return (
    <ComponentDocLayout
      title="Stamp & SwatchLabel"
      stamps={[{ label: 'data-slot="kante-stamp"' }]}
      summary="Replaces pastel capsule pill soup with crisp 4px monospace stamps and box-free 8×8 square index swatches."
      preview={
        <div className="space-y-6">
          <div className="flex flex-wrap gap-2">
            <KanteStamp variant="gold">Champion · 100%</KanteStamp>
            <KanteStamp variant="ink" showPip={false}>CREW</KanteStamp>
            <KanteStamp tone="emerald">Fee Exempt</KanteStamp>
            <KanteStamp tone="cobalt">In Review</KanteStamp>
            <KanteStamp tone="orange">Needs Revision</KanteStamp>
            <KanteStamp tone="crimson">Over Budget</KanteStamp>
            <KanteStamp variant="muted">Archived</KanteStamp>
          </div>
          <div className="space-y-3 border-t border-[var(--kante-divider)] pt-4">
            <div className="flex flex-wrap gap-1.5">
              {(['gold', 'cobalt', 'emerald', 'orange', 'crimson', 'ink'] as const).map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => setTone(t)}
                  className={`rounded-[6px] border px-2.5 py-1 font-mono text-[11px] font-bold uppercase cursor-pointer ${
                    tone === t
                      ? 'border-[#121826] bg-[var(--kante-accent)] text-[var(--kante-accent-fg)]'
                      : 'border-[var(--kante-divider)] bg-[var(--kante-surface-subtle)] text-[var(--kante-ink-muted)]'
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              <KanteSwatchLabel tone={tone} label="Active Committee" sublabel="14 verified members" />
              <KanteSwatchLabel tone="cobalt" label="Communications" sublabel="Press & social" size="sm" />
            </div>
          </div>
        </div>
      }
      code={`import { KanteStamp, KanteSwatchLabel } from './packages/kante/components';

<KanteStamp variant="gold">Champion · 100%</KanteStamp>
<KanteStamp tone="emerald">Fee Exempt</KanteStamp>
<KanteSwatchLabel tone="cobalt" label="Communications" sublabel="14 active members" />`}
      codeLabel="StampDemo.tsx"
      propsRows={[
        { prop: 'variant', type: "'paper' | 'gold' | 'ink' | 'muted'", defaultValue: "'paper'", description: 'Visual framing style for KanteStamp.' },
        { prop: 'tone', type: "'ink' | 'gold' | 'cobalt' | 'emerald' | 'orange' | 'crimson' | 'slate'", defaultValue: "'slate'", description: 'Semantic Swiss ink tone (violet/purple normalizes to ink).' },
        { prop: 'showPip', type: 'boolean', defaultValue: 'true (paper)', description: 'Show the 6×6 square semantic indicator pip.' },
        { prop: 'label / sublabel', type: 'ReactNode', description: 'Primary and secondary lines on KanteSwatchLabel.' },
      ]}
      notes={[
        'Legacy purple/violet tone strings automatically normalize to neutral ink to preserve the Swiss 5-ink palette.',
        'Always uses tabular numerals (`tabular-nums`) for amounts and percentages inside stamps.',
      ]}
    />
  );
}

function MeterDoc() {
  const [spent, setSpent] = useState(42);
  const [allocated, setAllocated] = useState(26);
  const [compact, setCompact] = useState(false);

  return (
    <ComponentDocLayout
      title="Meter"
      stamps={[{ label: 'role="progressbar"' }]}
      summary="Segmented 4px architectural progress gauge with sharp vertical ink dividers and accessible ARIA progressbar values."
      preview={
        <div className="space-y-5">
          <KanteMeter
            total={100}
            size={compact ? 'compact' : 'default'}
            ariaLabel="Budget utilization"
            showLegend
            segments={[
              { value: spent, tone: 'emerald', label: `Spent (${spent}%)` },
              { value: allocated, tone: 'gold', label: `Allocated (${allocated}%)` },
              { value: Math.max(0, 100 - spent - allocated), tone: 'slate', label: `Free (${Math.max(0, 100 - spent - allocated)}%)` },
            ]}
          />
          <div className="grid gap-4 border-t border-[var(--kante-divider)] pt-4 sm:grid-cols-3">
            <label className="space-y-1 text-[12px] font-bold">
              <span className="flex justify-between">
                <span>Spent</span>
                <span className="font-mono tabular-nums">{spent}%</span>
              </span>
              <input type="range" min={0} max={70} value={spent} onChange={(e) => setSpent(Number(e.target.value))} className="w-full accent-[#047857]" />
            </label>
            <label className="space-y-1 text-[12px] font-bold">
              <span className="flex justify-between">
                <span>Allocated</span>
                <span className="font-mono tabular-nums">{allocated}%</span>
              </span>
              <input type="range" min={0} max={Math.max(0, 100 - spent)} value={allocated} onChange={(e) => setAllocated(Number(e.target.value))} className="w-full accent-[#F5C518]" />
            </label>
            <KanteToggle label="Compact bar" checked={compact} onCheckedChange={setCompact} />
          </div>
        </div>
      }
      code={`<KanteMeter
  total={100}
  ariaLabel="Budget utilization"
  showLegend
  segments={[
    { value: 42, tone: 'emerald', label: 'Spent (42%)' },
    { value: 26, tone: 'gold', label: 'Allocated (26%)' },
  ]}
/>`}
      codeLabel="MeterDemo.tsx"
      propsRows={[
        { prop: 'segments', type: 'KanteMeterSegment[]', description: 'Array of { value, tone, label? } bars rendered left to right.' },
        { prop: 'total', type: 'number', description: 'Denominator for computing widths and aria-valuenow.' },
        { prop: 'ariaLabel', type: 'string', description: 'Accessible label attached to role="progressbar".' },
        { prop: 'size', type: "'compact' | 'default'", defaultValue: "'default'", description: 'Bar height (10px compact, 14px default).' },
        { prop: 'showLegend', type: 'boolean', defaultValue: 'false', description: 'Renders square-swatch legend items below the bar.' },
      ]}
      notes={[
        'Emits role="progressbar", aria-valuemin="0", aria-valuemax="100", and computed aria-valuenow.',
        'Hard 4px corners and vertical 1px dividers match Swiss ledger tables cleanly.',
      ]}
    />
  );
}

function AlertDoc() {
  return (
    <ComponentDocLayout
      title="Alert"
      stamps={[{ label: 'role="status" | "alert"' }]}
      summary="Grounded inline callout banners with a crisp 4px semantic left border stripe and high-contrast text inks."
      preview={
        <div className="space-y-3">
          <KanteAlert tone="info" title="Academic Year AY 2026-2027">
            All section allocations are locked for clearance review.
          </KanteAlert>
          <KanteAlert tone="success" title="Ledger reconciled">
            Section treasurer submissions match 100% of verified receipts.
          </KanteAlert>
          <KanteAlert tone="warning" title="Receipt attachment pending">
            Logistics logged ₱1,200.00 awaiting photo verification.
          </KanteAlert>
          <KanteAlert tone="danger" title="Sync failed for BSIT 4A">
            Connection timed out before saving rows. Retry safely without duplicates.
          </KanteAlert>
        </div>
      }
      code={`<KanteAlert tone="warning" title="Receipt pending">
  Logistics submitted a purchase draft awaiting photo attachment.
</KanteAlert>`}
      codeLabel="AlertDemo.tsx"
      propsRows={[
        { prop: 'tone', type: "'info' | 'success' | 'warning' | 'danger'", defaultValue: "'info'", description: 'Controls accent stripe, icon, and ARIA live role.' },
        { prop: 'title', type: 'ReactNode', description: 'Optional bold headline line.' },
        { prop: 'children', type: 'ReactNode', description: 'Body message rendered in muted ink.' },
      ]}
      notes={[
        'Automatically switches ARIA role to "alert" for danger tone and "status" for info/success/warning.',
        'Uses semantic text tokens (--kante-*-text) tuned for Paper Light and Obsidian Dark contrast.',
      ]}
    />
  );
}

function NumberFieldDoc() {
  const [zeroAmount, setZeroAmount] = useState<number | null>(0);
  const [feeAmount, setFeeAmount] = useState<number | null>(1214);
  const [showSteppers, setShowSteppers] = useState(true);

  return (
    <ComponentDocLayout
      title="NumberField"
      stamps={[
        { label: 'New in v0.3.0', tone: 'emerald' },
        { label: '@base-ui/react/number-field', tone: 'cobalt' },
      ]}
      summary="Null-safe numeric & currency input built to permanently eliminate the zero-cannot-be-deleted-with-Backspace trap on desktop and mobile."
      preview={
        <div className="space-y-5">
          <div className="grid gap-5 md:grid-cols-2">
            <div className="space-y-2">
              <KanteNumberField
                id="docs-nf-zero"
                label="Try Backspace on 0"
                prefix="₱"
                value={zeroAmount}
                onChange={setZeroAmount}
                min={0}
                step={50}
                showSteppers={showSteppers}
                hint="Focus selects 0 automatically; Backspace clears cleanly to null."
              />
              <p className="font-mono text-[11.5px] text-[var(--kante-ink-muted)]">
                State value:{' '}
                <strong className="text-[var(--kante-ink)]">
                  {zeroAmount === null ? 'null' : zeroAmount}
                </strong>
              </p>
            </div>

            <div className="space-y-2">
              <KanteNumberField
                id="docs-nf-fee"
                label="Annual assessment"
                prefix="₱"
                suffix="PHP"
                value={feeAmount}
                onChange={setFeeAmount}
                min={0}
                step={100}
                showSteppers={showSteppers}
                hint="Supports decimal inputMode and stepper buttons."
              />
              <p className="font-mono text-[11.5px] text-[var(--kante-ink-muted)]">
                State value:{' '}
                <strong className="text-[var(--kante-ink)]">
                  {feeAmount === null ? 'null' : feeAmount}
                </strong>
              </p>
            </div>
          </div>

          <div className="border-t border-[var(--kante-divider)] pt-4">
            <KanteToggle
              label="Show increment/decrement steppers"
              description="44px minimum height on mobile viewports."
              checked={showSteppers}
              onCheckedChange={setShowSteppers}
            />
          </div>
        </div>
      }
      code={`const [amount, setAmount] = useState<number | null>(0);

<KanteNumberField
  label="Payment amount"
  prefix="₱"
  value={amount}
  onChange={setAmount} // preserves null when cleared!
  min={0}
  step={50}
/>`}
      codeLabel="NumberFieldDemo.tsx"
      propsRows={[
        { prop: 'value', type: 'number | null', description: 'Controlled nullable numeric value. Never coerce null → 0 during editing.' },
        { prop: 'onChange', type: '(value: number | null) => void', description: 'Receives null when the user clears the field via Backspace.' },
        { prop: 'prefix / suffix', type: 'ReactNode', description: 'Inline unit decorations (e.g. "₱", "PHP", "%").' },
        { prop: 'showSteppers', type: 'boolean', defaultValue: 'true', description: 'Show minus/plus stepper buttons.' },
        { prop: 'min / max / step', type: 'number', defaultValue: 'step=1', description: 'Bounds and stepper increment size.' },
        { prop: 'error', type: 'string | boolean', defaultValue: 'false', description: 'Crimson edge + optional role="alert" validation copy.' },
      ]}
      notes={[
        'Zero-Backspace Contract: onValueChange passes `next ?? null` directly to state so clearing `0` works on the first keypress.',
        'Focusing an input holding `0` selects the character so typing immediately replaces it.',
        'Enforces `max-width: 100%; min-width: 0` so prefixed/suffixed inputs never overflow 360px screens.',
      ]}
    />
  );
}

function PinOtpDoc({ reducedMotion }: { reducedMotion: boolean }) {
  const [pin, setPin] = useState('24');
  const [masked, setMasked] = useState(false);
  const [code, setCode] = useState('V8K2');
  const [error, setError] = useState(false);

  return (
    <ComponentDocLayout
      title="PinOtp"
      stamps={[{ label: 'Spatial Fast Spring' }, { label: 'Zero autoFocus', tone: 'emerald' }]}
      summary="Tactile 4-digit PIN and 6-character alphanumeric OTP entry with spring pop feedback, paste support, arrow keys, and visibility toggle."
      preview={
        <div className="space-y-6">
          <div className="grid gap-8 md:grid-cols-2">
            <KantePinOtp
              id="docs-pin"
              label="4-digit Crew PIN"
              length={4}
              mode="numeric"
              value={pin}
              onChange={setPin}
              masked={masked}
              error={error}
              showToggle
              onToggleMasked={() => setMasked((v) => !v)}
              reducedMotionOverride={reducedMotion}
            />
            <KantePinOtp
              id="docs-otp"
              label="6-character Access Code"
              length={6}
              mode="alphanumeric"
              value={code}
              onChange={setCode}
              error={error}
              reducedMotionOverride={reducedMotion}
            />
          </div>
          <div className="border-t border-[var(--kante-divider)] pt-4">
            <KanteToggle label="Simulate validation error" checked={error} onCheckedChange={setError} />
          </div>
        </div>
      }
      code={`<KantePinOtp
  id="crew-pin"
  label="4-digit Crew PIN"
  length={4}
  mode="numeric"
  value={pin}
  onChange={setPin}
  masked={masked}
  showToggle
  onToggleMasked={() => setMasked((v) => !v)}
/>`}
      codeLabel="PinOtpDemo.tsx"
      propsRows={[
        { prop: 'length', type: 'number', defaultValue: '4', description: 'Number of cells (6 inserts a centered gold dash).' },
        { prop: 'mode', type: "'numeric' | 'alphanumeric'", defaultValue: "'numeric'", description: 'Character sanitizer and mobile inputMode.' },
        { prop: 'masked / showToggle', type: 'boolean', defaultValue: 'false', description: 'Switch between password masking and clear text.' },
        { prop: 'error', type: 'boolean', defaultValue: 'false', description: 'Sets aria-invalid and crimson cell borders.' },
        { prop: 'onComplete', type: '(value: string) => void', description: 'Fires once when the final character fills.' },
      ]}
      notes={[
        'Never auto-focuses on mount so mobile keyboards do not hijack page scroll.',
        'Supports multi-character paste, Backspace jump-back, and Left/Right arrow navigation.',
        'Single focus ring only via `.kante-pin-cell` overriding the @layer base outline cleanly.',
      ]}
    />
  );
}

function SelectDoc() {
  const [committee, setCommittee] = useState('comm');
  const [compact, setCompact] = useState('exec');
  return (
    <ComponentDocLayout
      title="Select"
      stamps={[{ label: '@base-ui/react/popover' }, { label: 'Auto Sheet > 8 items', tone: 'emerald' }]}
      summary="Structured selector that renders a crisp Popover for short lists and promotes to a searchable KanteSheet for larger lists."
      preview={
        <div className="grid gap-4 md:grid-cols-2">
          <KanteSelect
            id="docs-select-compact"
            label="Popover mode (compact)"
            value={compact}
            onChange={setCompact}
            searchable={false}
            options={[
              { value: 'exec', label: 'Executive Committee', sublabel: 'Fee exempt officers', tone: 'gold' },
              { value: 'comm', label: 'Communications', sublabel: 'Design & social', tone: 'cobalt' },
              { value: 'log', label: 'Logistics', sublabel: 'Purchasing & receipts', tone: 'emerald' },
            ]}
          />
          <KanteSelect
            id="docs-select-sheet"
            label="Searchable sheet mode"
            value={committee}
            onChange={setCommittee}
            searchable
            options={[
              { value: 'exec', label: 'Executive Committee', sublabel: 'Fee exempt officers', tone: 'gold' },
              { value: 'comm', label: 'Communications', sublabel: 'Design & social media', tone: 'cobalt' },
              { value: 'log', label: 'Logistics', sublabel: 'Purchasing & receipts', tone: 'emerald' },
              { value: 'tech', label: 'Technical Affairs', sublabel: 'AV & systems', tone: 'slate' },
              { value: 'fin', label: 'Finance', sublabel: 'Collections & ledger', tone: 'orange' },
              { value: 'aud', label: 'Audit', sublabel: 'Verification & checks', tone: 'crimson' },
            ]}
          />
        </div>
      }
      code={`<KanteSelect
  label="Committee"
  value={committee}
  onChange={setCommittee}
  searchable
  options={[
    { value: 'comm', label: 'Communications', sublabel: 'Design & media', tone: 'cobalt' },
    { value: 'log', label: 'Logistics', sublabel: 'Purchasing', tone: 'emerald' },
  ]}
/>`}
      codeLabel="SelectDemo.tsx"
      propsRows={[
        { prop: 'options', type: 'KanteSelectOption[]', description: 'Array of { value, label, sublabel?, tone? } items.' },
        { prop: 'searchable', type: 'boolean', defaultValue: 'options.length > 8', description: 'Forces bottom-sheet searchable mode when true.' },
        { prop: 'placeholder', type: 'string', defaultValue: "'Select option'", description: 'Fallback text when no value matches.' },
      ]}
      notes={[
        'Uses square 8×8 index swatches instead of pastel pills inside option rows.',
        'Searchable sheet mode provides generous thumb targets on mobile.',
      ]}
    />
  );
}

function DatePickerDoc() {
  const [date, setDate] = useState<string | null>('2026-12-20');
  return (
    <ComponentDocLayout
      title="DatePicker"
      stamps={[{ label: '@base-ui/react/popover' }, { label: 'PHT Presets', tone: 'emerald' }]}
      summary="6×7 monthly calendar grid with quick presets (Today, Tomorrow, +3d, +7d), Calendar ↔ Input mode switch, and clearable ISO value."
      preview={
        <div className="max-w-sm space-y-3">
          <KanteDatePicker id="docs-date" label="Event date" value={date} onChange={setDate} />
          <p className="font-mono text-[11.5px] text-[var(--kante-ink-muted)]">
            ISO value: <strong className="text-[var(--kante-ink)]">{date ?? 'null'}</strong>
          </p>
        </div>
      }
      code={`<KanteDatePicker
  label="Event date"
  value={date}
  onChange={setDate}
  clearable
/>`}
      codeLabel="DatePickerDemo.tsx"
      propsRows={[
        { prop: 'value', type: 'string | null', description: 'ISO date string (`YYYY-MM-DD`) or null.' },
        { prop: 'onChange', type: '(iso: string | null) => void', description: 'Called on preset click, cell pick, input edit, or clear.' },
        { prop: 'min / max', type: 'string', description: 'Disables out-of-range calendar cells.' },
        { prop: 'clearable', type: 'boolean', defaultValue: 'true', description: 'Shows quick inline clear button when populated.' },
      ]}
      notes={[
        'Provides an exact `<input type="date">` toggle for rapid keyboard entry.',
        'Prevents clipping on narrow viewports via `w-[min(92vw,312px)]`.',
      ]}
    />
  );
}

function TimePickerDoc() {
  const [windowLabel, setWindowLabel] = useState('1:00 PM – 4:00 PM PHT');
  return (
    <ComponentDocLayout
      title="TimePicker"
      stamps={[{ label: '12h PHT Windows' }]}
      summary="Event time-window selector tailored for Philippine Time (PHT) with one-tap campus presets and a custom start/end builder."
      preview={
        <div className="max-w-sm space-y-3">
          <KanteTimePicker id="docs-time" label="Event window" value={windowLabel} onChange={setWindowLabel} />
          <p className="font-mono text-[11.5px] text-[var(--kante-ink-muted)]">
            Selected: <strong className="text-[var(--kante-ink)]">{windowLabel}</strong>
          </p>
        </div>
      }
      code={`<KanteTimePicker
  label="Event window (PHT)"
  value={windowLabel}
  onChange={setWindowLabel}
/>`}
      codeLabel="TimePickerDemo.tsx"
      propsRows={[
        { prop: 'value', type: 'string', description: 'Human-readable 12-hour PHT range label.' },
        { prop: 'onChange', type: '(label: string) => void', description: 'Called on preset click or Apply window.' },
        { prop: 'disabled', type: 'boolean', defaultValue: 'false', description: 'Disables trigger interaction.' },
      ]}
      notes={[
        'Displays time windows in monospace tabular numerals for clean alignment in event rosters.',
        'Responsive popover width guarantees zero overflow at 360px.',
      ]}
    />
  );
}

function NavigationDoc({ reducedMotion }: { reducedMotion: boolean }) {
  const [dockTab, setDockTab] = useState('home');
  const [railTab, setRailTab] = useState('home');
  const [online, setOnline] = useState(true);

  return (
    <ComponentDocLayout
      title="Navigation"
      stamps={[{ label: 'Spatial Default Spring' }, { label: 'Concentric 16 − 6 = 10', tone: 'emerald' }]}
      summary="Cohesive cross-viewport navigation primitives: KanteAppBar (editorial top header), KanteFloatingDock (mobile thumb pill), and KanteRailNav (desktop sidebar)."
      preview={
        <div className="grid gap-6 lg:grid-cols-12">
          <div className="space-y-3 lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-mono text-[11.5px] font-bold text-[var(--kante-ink-muted)]">
                KanteAppBar + KanteFloatingDock
              </span>
              <button
                type="button"
                onClick={() => setOnline((v) => !v)}
                className="kante-btn kante-btn-surface px-3 py-1.5 text-[12px]"
              >
                {online ? 'Simulate Offline' : 'Go Online'}
              </button>
            </div>
            <div className="overflow-hidden rounded-[14px] border-[1.5px] border-[var(--kante-border)] bg-[var(--kante-paper)]">
              <KanteAppBar
                title={DEMO_TAB_TITLES[dockTab]}
                subtitle="AY 2026-2027"
                isOnline={online}
                initials="MA"
                accountName="Mark Lloyd Añabeza"
                accountMeta="Governor · BSIT 2B"
                groupLabel="Executive Committee"
                groupTone="gold"
                onSignOut={() => setDockTab('home')}
              />
              <div className="flex min-h-[140px] flex-col items-center justify-center p-5 text-center">
                <p className="font-mono text-[11px] uppercase text-[var(--kante-ink-muted)]">Active route</p>
                <p className="mt-1 font-display text-[22px] font-bold">{DEMO_TAB_TITLES[dockTab]} View</p>
              </div>
              <div className="p-2.5 pt-0">
                <KanteFloatingDock
                  items={DEMO_NAV_ITEMS}
                  activeKey={dockTab}
                  onSelect={setDockTab}
                  layoutId="docs-dock-active"
                  reducedMotionOverride={reducedMotion}
                />
              </div>
            </div>
          </div>

          <div className="space-y-3 lg:col-span-5">
            <span className="block font-mono text-[11.5px] font-bold text-[var(--kante-ink-muted)]">
              KanteRailNav
            </span>
            <div className="rounded-[10px] border border-[var(--kante-divider)] bg-[var(--kante-paper)] p-2.5">
              <KanteRailNav
                items={DEMO_NAV_ITEMS}
                activeKey={railTab}
                onSelect={setRailTab}
                layoutId="docs-rail-active"
                reducedMotionOverride={reducedMotion}
              />
            </div>
          </div>
        </div>
      }
      code={`<KanteFloatingDock
  items={items}
  activeKey={tab}
  onSelect={setTab}
  layoutId="crew-dock-active"
/>

<KanteRailNav
  items={items}
  activeKey={tab}
  onSelect={setTab}
  layoutId="crew-rail-active"
/>`}
      codeLabel="NavigationDemo.tsx"
      propsRows={[
        { prop: 'items', type: 'KanteNavItem[]', description: 'Array of { key, label, icon, badge? } entries.' },
        { prop: 'activeKey', type: 'string', description: 'Current route key receiving aria-current="page".' },
        { prop: 'layoutId', type: 'string', description: 'Unique motion LayoutGroup ID per nav instance.' },
        { prop: 'reducedMotionOverride', type: 'boolean', description: 'Overrides OS reduced-motion preference.' },
      ]}
      notes={[
        'KanteFloatingDock applies the Concentric Corner Law: 16px outer frame − 6px padding = 10px active pill.',
        'Every dock tab and mobile rail button satisfies the >= 44px touch target floor.',
      ]}
    />
  );
}

function SheetDoc() {
  const [open, setOpen] = useState(false);
  const [note, setNote] = useState('Paskuhan stage allocation');
  const [savedNote, setSavedNote] = useState('Paskuhan stage allocation');
  const isDirty = note !== savedNote;

  return (
    <ComponentDocLayout
      title="Sheet"
      stamps={[
        { label: 'Upgraded in v0.3.0', tone: 'emerald' },
        { label: 'isDirty Guard', tone: 'orange' },
      ]}
      summary="Accessible bottom-sheet on mobile / centered modal on desktop powered by @base-ui/react/dialog with an inline discard confirmation guard."
      preview={
        <div className="space-y-4">
          <div className="flex flex-wrap items-center gap-3">
            <button type="button" onClick={() => setOpen(true)} className="kante-btn kante-btn-accent min-h-[44px]">
              <Layers size={15} aria-hidden="true" />
              <span>Open KanteSheet (with isDirty guard)</span>
            </button>
            <KanteStamp tone={isDirty ? 'orange' : 'emerald'}>
              {isDirty ? 'Unsaved changes' : 'Clean'}
            </KanteStamp>
          </div>
          <p className="text-[12.5px] text-[var(--kante-ink-muted)]">
            Open the sheet, edit the text field, then press <strong>Escape</strong>, click the
            backdrop, or hit the <strong>X</strong> button to trigger the inline warning bar.
          </p>

          <KanteSheet
            open={open}
            onOpenChange={setOpen}
            isDirty={isDirty}
            onDiscardConfirm={() => setNote(savedNote)}
            title="Edit budget line item"
            description="Closing with unsaved edits asks for confirmation inline."
          >
            <div className="space-y-4">
              <div className="space-y-1.5">
                <label htmlFor="docs-sheet-note" className="block text-[12.5px] font-bold">
                  Line item label
                </label>
                <input
                  id="docs-sheet-note"
                  type="text"
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  className="kante-input"
                />
              </div>
              <div className="flex flex-wrap justify-end gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setSavedNote(note);
                    setOpen(false);
                  }}
                  className="kante-btn kante-btn-accent min-h-[44px]"
                >
                  Save changes
                </button>
              </div>
            </div>
          </KanteSheet>
        </div>
      }
      code={`<KanteSheet
  open={open}
  onOpenChange={setOpen}
  isDirty={draft !== saved}
  onDiscardConfirm={() => setDraft(saved)}
  title="Edit budget item"
>
  <input className="kante-input" value={draft} onChange={...} />
</KanteSheet>`}
      codeLabel="SheetDemo.tsx"
      propsRows={[
        { prop: 'open / onOpenChange', type: 'boolean / fn', description: 'Controlled Dialog open state.' },
        { prop: 'isDirty', type: 'boolean', defaultValue: 'false', description: 'Intercepts backdrop, Escape, and Close clicks with an inline warning.' },
        { prop: 'discardTitle / discardMessage', type: 'string', description: 'Custom copy for the discard guard banner.' },
        { prop: 'onDiscardConfirm', type: '() => void', description: 'Runs immediately before closing when user confirms discard.' },
      ]}
      notes={[
        'Never uses `window.confirm` — the inline Swiss warning bar stays inside the dialog focus trap.',
        'Mobile close button expands to a full 44×44px touch target.',
      ]}
    />
  );
}

function ToggleDoc({ reducedMotion }: { reducedMotion: boolean }) {
  const [a, setA] = useState(true);
  const [b, setB] = useState(false);
  return (
    <ComponentDocLayout
      title="Toggle"
      stamps={[
        { label: 'New in v0.3.0', tone: 'emerald' },
        { label: '@base-ui/react/switch', tone: 'cobalt' },
      ]}
      summary="Crisp hard-edge square-thumb switch built on Base UI Switch with Spatial Fast spring snap physics."
      preview={
        <div className="max-w-md space-y-2.5">
          <KanteToggle
            label="Email payment alerts"
            description="Notify finance when section treasurers upload slips."
            checked={a}
            onCheckedChange={setA}
            reducedMotionOverride={reducedMotion}
          />
          <KanteToggle
            label="Lock academic period"
            description="Prevents edits while clearance signing is active."
            checked={b}
            onCheckedChange={setB}
            reducedMotionOverride={reducedMotion}
          />
          <KanteToggle
            label="Disabled preference"
            description="Read-only state example."
            checked={true}
            onCheckedChange={() => {}}
            disabled
            reducedMotionOverride={reducedMotion}
          />
        </div>
      }
      code={`<KanteToggle
  label="Lock academic period"
  description="Prevents edits while clearance signing is active."
  checked={locked}
  onCheckedChange={setLocked}
/>`}
      codeLabel="ToggleDemo.tsx"
      propsRows={[
        { prop: 'label', type: 'ReactNode', description: 'Clickable primary label bound via htmlFor.' },
        { prop: 'description', type: 'ReactNode', description: 'Optional muted helper text below label.' },
        { prop: 'checked / onCheckedChange', type: 'boolean / fn', description: 'Controlled switch value.' },
        { prop: 'disabled', type: 'boolean', defaultValue: 'false', description: 'Blocks interaction and softens contrast.' },
      ]}
      notes={[
        'Emits native `role="switch"` and `aria-checked` via `@base-ui/react/switch`.',
        'Row wrapper enforces `min-h-[44px]` for comfortable mobile tapping.',
      ]}
    />
  );
}

function StepperDoc() {
  const [step, setStep] = useState(1);
  const steps = [
    { key: 'declare', label: 'Declare event', detail: 'Governor · Admin' },
    { key: 'allocate', label: 'Allocate budget', detail: 'Finance approval' },
    { key: 'log', label: 'Log receipts', detail: 'Logistics crew' },
    { key: 'audit', label: 'Audit close', detail: 'Final balance' },
  ];

  return (
    <ComponentDocLayout
      title="Stepper"
      stamps={[{ label: 'New in v0.3.0', tone: 'emerald' }]}
      summary="Responsive Swiss multi-step track displaying completed (emerald), current (active accent), and upcoming workflow stages."
      preview={
        <div className="space-y-4">
          <KanteStepper steps={steps} currentIndex={step} onSelect={setStep} />
          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--kante-divider)] pt-4">
            <span className="font-mono text-[12px] text-[var(--kante-ink-muted)]">
              Step {step + 1} of {steps.length}: <strong>{steps[step].label}</strong>
            </span>
            <div className="flex gap-2">
              <button
                type="button"
                disabled={step === 0}
                onClick={() => setStep((s) => Math.max(0, s - 1))}
                className="kante-btn kante-btn-surface min-h-[40px] px-3 py-1.5 text-[12.5px]"
              >
                Previous
              </button>
              <button
                type="button"
                disabled={step === steps.length - 1}
                onClick={() => setStep((s) => Math.min(steps.length - 1, s + 1))}
                className="kante-btn kante-btn-accent min-h-[40px] px-3 py-1.5 text-[12.5px]"
              >
                Next step
              </button>
            </div>
          </div>
        </div>
      }
      code={`<KanteStepper
  steps={[
    { key: 'declare', label: 'Declare event', detail: 'Governor' },
    { key: 'allocate', label: 'Allocate budget', detail: 'Finance' },
  ]}
  currentIndex={step}
  onSelect={setStep}
/>`}
      codeLabel="StepperDemo.tsx"
      propsRows={[
        { prop: 'steps', type: 'KanteStepItem[]', description: 'Array of { key, label, detail? } definitions.' },
        { prop: 'currentIndex', type: 'number', description: '0-based active step index.' },
        { prop: 'onSelect', type: '(index: number) => void', description: 'Optional handler making steps interactive buttons.' },
        { prop: 'ariaLabel', type: 'string', defaultValue: "'Workflow steps'", description: 'Accessible label for the nav landmark.' },
      ]}
      notes={[
        'Stacks vertically on small screens (`< 640px`) and expands horizontally on larger viewports for zero overflow.',
        'Active step emits `aria-current="step"`.',
      ]}
    />
  );
}

function EmptyStateDoc() {
  const [created, setCreated] = useState(0);
  return (
    <ComponentDocLayout
      title="EmptyState"
      stamps={[{ label: 'New in v0.3.0', tone: 'emerald' }, { label: '.kante-chamfer', tone: 'gold' }]}
      summary="Structured dashed Swiss placeholder featuring a signature chamfered icon tile, concise copy, and optional primary CTA."
      preview={
        <KanteEmptyState
          icon={<FolderOpen size={22} />}
          title={created > 0 ? `${created} draft receipt${created > 1 ? 's' : ''} queued` : 'No receipts attached yet'}
          description="Upload a photo of your official receipt so Finance can verify and reconcile this committee allocation."
          action={
            <button
              type="button"
              onClick={() => setCreated((c) => c + 1)}
              className="kante-btn kante-btn-accent min-h-[44px]"
            >
              <Plus size={15} aria-hidden="true" />
              <span>Attach sample receipt</span>
            </button>
          }
        />
      }
      code={`<KanteEmptyState
  icon={<FolderOpen size={22} />}
  title="No receipts attached yet"
  description="Upload a photo so Finance can verify this allocation."
  action={<button className="kante-btn kante-btn-accent">Upload receipt</button>}
/>`}
      codeLabel="EmptyStateDemo.tsx"
      propsRows={[
        { prop: 'icon', type: 'ReactNode', description: 'Displayed inside a chamfered 48×48 accent tile.' },
        { prop: 'title', type: 'ReactNode', description: 'Short display heading.' },
        { prop: 'description', type: 'ReactNode', description: 'Supporting sentence constrained to 36ch measure.' },
        { prop: 'action', type: 'ReactNode', description: 'Optional button or link slot.' },
      ]}
      notes={[
        'Chamfered accent mark is decorative (`aria-hidden="true"`) so screen readers announce the title directly.',
      ]}
    />
  );
}

export function renderComponentDoc(pageId: DocPageId, reducedMotion: boolean): ReactNode {
  switch (pageId) {
    case 'stamp':
      return <StampDoc />;
    case 'meter':
      return <MeterDoc />;
    case 'alert':
      return <AlertDoc />;
    case 'number-field':
      return <NumberFieldDoc />;
    case 'pin-otp':
      return <PinOtpDoc reducedMotion={reducedMotion} />;
    case 'select':
      return <SelectDoc />;
    case 'date-picker':
      return <DatePickerDoc />;
    case 'time-picker':
      return <TimePickerDoc />;
    case 'navigation':
      return <NavigationDoc reducedMotion={reducedMotion} />;
    case 'sheet':
      return <SheetDoc />;
    case 'toggle':
      return <ToggleDoc reducedMotion={reducedMotion} />;
    case 'stepper':
      return <StepperDoc />;
    case 'empty-state':
      return <EmptyStateDoc />;
    default:
      return null;
  }
}
