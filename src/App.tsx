import { useEffect, useState } from 'react';
import {
  Bell,
  CalendarCheck,
  CheckSquare,
  Home,
  Layers,
  Menu,
  Moon,
  Sparkles,
  Sun,
} from 'lucide-react';
import {
  KanteAlert,
  KanteAppBar,
  KanteDatePicker,
  KanteFloatingDock,
  KanteMeter,
  KantePinOtp,
  KanteRailNav,
  KanteSelect,
  KanteSheet,
  KanteStamp,
  KanteSwatchLabel,
  KanteTimePicker,
  type KanteNavItem,
} from '../packages/kante/components';

const TOKEN_SWATCHES = [
  { name: 'Paper Canvas', varName: '--kante-paper', hex: '#F7F5EE', darkHex: '#0E1117' },
  { name: 'Raised Surface', varName: '--kante-surface', hex: '#FFFFFF', darkHex: '#161B26' },
  { name: 'Ink / Edge', varName: '--kante-ink', hex: '#121826', darkHex: '#F4F1E8' },
  { name: 'CIDS Gold', varName: '--kante-gold', hex: '#F5C518', darkHex: '#F5C518' },
  { name: 'Electric Cobalt', varName: '--kante-cobalt', hex: '#2563EB', darkHex: '#2563EB' },
  { name: 'Emerald', varName: '--kante-emerald', hex: '#047857', darkHex: '#047857' },
  { name: 'Signal Orange', varName: '--kante-orange', hex: '#EA580C', darkHex: '#EA580C' },
  { name: 'Crimson', varName: '--kante-crimson', hex: '#9F1239', darkHex: '#9F1239' },
];

const NAV_ITEMS: KanteNavItem[] = [
  { key: 'home', label: 'Home', icon: <Home size={18} aria-hidden="true" /> },
  { key: 'tasks', label: 'Tasks', icon: <CheckSquare size={18} aria-hidden="true" /> },
  { key: 'attendance', label: 'Attend', icon: <CalendarCheck size={18} aria-hidden="true" /> },
  { key: 'alerts', label: 'Alerts', icon: <Bell size={18} aria-hidden="true" />, badge: 3 },
  { key: 'more', label: 'More', icon: <Menu size={18} aria-hidden="true" /> },
];

const TAB_TITLES: Record<string, string> = {
  home: 'Home',
  tasks: 'Tasks',
  attendance: 'Attendance',
  alerts: 'Alerts',
  more: 'More',
};

export default function App() {
  const [dark, setDark] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [copiedVar, setCopiedVar] = useState<string | null>(null);

  const [pin, setPin] = useState('24');
  const [pinMasked, setPinMasked] = useState(false);
  const [code, setCode] = useState('V8K2');

  const [dockTab, setDockTab] = useState('home');
  const [railTab, setRailTab] = useState('home');
  const [online, setOnline] = useState(true);
  const [spentPct, setSpentPct] = useState(42);
  const [reservedPct, setReservedPct] = useState(26);
  const [sheetOpen, setSheetOpen] = useState(false);

  const [selectedCommittee, setSelectedCommittee] = useState('comm');
  const [selectedDate, setSelectedDate] = useState<string | null>('2026-12-20');
  const [selectedTime, setSelectedTime] = useState('1:00 PM – 4:00 PM PHT');

  useEffect(() => {
    document.documentElement.dataset.theme = dark ? 'dark' : 'light';
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', dark ? '#0E1117' : '#F7F5EE');
  }, [dark]);

  const copyToken = async (varName: string) => {
    try {
      await navigator.clipboard.writeText(`var(${varName})`);
      setCopiedVar(varName);
      window.setTimeout(() => setCopiedVar((prev) => (prev === varName ? null : prev)), 1400);
    } catch {
      // Clipboard unavailable in restricted contexts
    }
  };

  return (
    <div className="min-h-screen bg-[var(--kante-paper)] text-[var(--kante-ink)] transition-colors duration-200">
      {/* Top Studio Header */}
      <header className="sticky top-0 z-30 border-b-[1.5px] border-[var(--kante-border)] bg-[var(--kante-paper)]/94 backdrop-blur-md">
        <div className="mx-auto flex h-[60px] max-w-6xl items-center justify-between gap-3 px-4 sm:px-6">
          <div className="flex items-center gap-2.5">
            <span
              aria-hidden="true"
              className="kante-chamfer inline-flex h-8 w-8 items-center justify-center bg-[var(--kante-gold)] font-mono text-[13px] font-bold text-[#121826] border-[1.5px] border-[#121826]"
            >
              K
            </span>
            <span className="font-display text-[18px] font-bold tracking-[-0.025em]">Kante</span>
            <KanteStamp variant="ink" showPip={false}>
              v0.2.0
            </KanteStamp>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setReducedMotion((v) => !v)}
              aria-pressed={reducedMotion}
              className="hidden sm:inline-flex items-center gap-1.5 rounded-[8px] border-[1.5px] border-[var(--kante-border)] bg-[var(--kante-surface)] px-2.5 py-1.5 font-mono text-[11px] font-bold text-[var(--kante-ink)] cursor-pointer hover:bg-[var(--kante-surface-subtle)]"
            >
              <Sparkles size={13} aria-hidden="true" />
              <span>{reducedMotion ? 'Motion: Reduced' : 'Motion: Spring'}</span>
            </button>

            <button
              type="button"
              onClick={() => setDark((v) => !v)}
              className="kante-btn kante-btn-gold px-3 py-1.5 text-[12.5px]"
            >
              {dark ? <Sun size={14} aria-hidden="true" /> : <Moon size={14} aria-hidden="true" />}
              <span>{dark ? 'Paper Light' : 'Obsidian Dark'}</span>
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl space-y-10 px-4 py-10 sm:px-6 sm:py-14">
        {/* Hero */}
        <section className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="space-y-4 lg:col-span-8">
            <div className="flex flex-wrap items-center gap-2">
              <KanteStamp variant="gold">Swiss Neo-Brutalist Expressive</KanteStamp>
              <KanteStamp tone="cobalt">React 19 · Tailwind v4</KanteStamp>
            </div>
            <h1 className="font-display text-[36px] font-bold leading-[1.06] tracking-[-0.03em] sm:text-[52px]">
              Crisp edges. Mechanical springs. Zero mush.
            </h1>
            <p className="max-w-2xl text-[15px] leading-relaxed text-[var(--kante-ink-muted)] sm:text-[16.5px]">
              <strong>Kante</strong> combines Swiss International grid rigor with expressive tactile
              motion, chamfered geometry, sharp index swatches, and dual Paper Light / Drafting
              Obsidian Dark polarity. Extracted directly from LevelUpSIDS.
            </p>
          </div>

          <div className="kante-card p-5 space-y-3 lg:col-span-4">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[var(--kante-ink-muted)]">
                Focus Ring Contract
              </span>
              <KanteStamp tone="emerald">WCAG AA</KanteStamp>
            </div>
            <label htmlFor="demo-focus-input" className="block text-[12.5px] font-semibold">
              Click or tab inside to verify single gold ring
            </label>
            <input
              id="demo-focus-input"
              type="text"
              placeholder="Single #F5C518 ring only…"
              className="kante-input font-mono text-[13px]"
            />
          </div>
        </section>

        {/* 1. Color & Token Swatches */}
        <section className="space-y-4">
          <div className="flex items-baseline justify-between gap-2">
            <h2 className="font-display text-[22px] font-bold tracking-[-0.02em]">
              01 · Polarity &amp; Color Tokens
            </h2>
            <span className="font-mono text-[11.5px] text-[var(--kante-ink-muted)]">
              {copiedVar ? `Copied var(${copiedVar})` : 'Click any swatch to copy var()'}
            </span>
          </div>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {TOKEN_SWATCHES.map((swatch) => {
              const displayHex = dark ? swatch.darkHex : swatch.hex;
              return (
                <button
                  key={swatch.varName}
                  type="button"
                  onClick={() => void copyToken(swatch.varName)}
                  className="kante-card-sm flex items-center gap-3 p-3 text-left transition-transform hover:-translate-y-0.5 cursor-pointer"
                >
                  <span
                    aria-hidden="true"
                    className="h-9 w-9 shrink-0 rounded-[4px] border-[1.5px] border-[var(--kante-border)]"
                    style={{ backgroundColor: displayHex }}
                  />
                  <div className="min-w-0">
                    <p className="truncate text-[12.5px] font-bold">{swatch.name}</p>
                    <p className="truncate font-mono text-[11px] text-[var(--kante-ink-muted)]">
                      {displayHex}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        {/* 2. Stamps, Index Swatches & Segmented Meter */}
        <section className="grid gap-6 lg:grid-cols-2">
          <div className="kante-card p-6 space-y-5">
            <div>
              <h2 className="font-display text-[20px] font-bold tracking-[-0.02em]">
                02 · Stamps &amp; Index Swatches
              </h2>
              <p className="mt-1 text-[13px] text-[var(--kante-ink-muted)]">
                Replaces pastel capsule pills with sharp 4px stamps and box-free 8px square swatches.
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              <KanteStamp variant="gold">Champion · 100%</KanteStamp>
              <KanteStamp variant="ink" showPip={false}>
                CREW
              </KanteStamp>
              <KanteStamp tone="emerald">Fee Exempt</KanteStamp>
              <KanteStamp tone="cobalt">In Review</KanteStamp>
              <KanteStamp tone="orange">Needs Revision</KanteStamp>
              <KanteStamp tone="crimson">Over Budget</KanteStamp>
              <KanteStamp variant="muted">Archived</KanteStamp>
            </div>

            <div className="grid grid-cols-2 gap-3 border-t border-[var(--kante-divider)] pt-4">
              <KanteSwatchLabel tone="cobalt" label="Communications" sublabel="14 active members" />
              <KanteSwatchLabel tone="emerald" label="Logistics" sublabel="Receipt capture" />
              <KanteSwatchLabel tone="gold" label="Executive Board" sublabel="Fee exempt officers" />
              <KanteSwatchLabel tone="ink" label="Technical Affairs" sublabel="Legacy ink mapping" />
            </div>
          </div>

          <div className="kante-card p-6 space-y-5">
            <div>
              <h2 className="font-display text-[20px] font-bold tracking-[-0.02em]">
                03 · Segmented Architectural Meter
              </h2>
              <p className="mt-1 text-[13px] text-[var(--kante-ink-muted)]">
                Sharp 4px progress bar with vertical ink dividers and full ARIA semantics.
              </p>
            </div>

            <KanteMeter
              total={100}
              ariaLabel="Budget utilization"
              showLegend
              segments={[
                { value: spentPct, tone: 'emerald', label: `Spent (${spentPct}%)` },
                { value: reservedPct, tone: 'gold', label: `Allocated (${reservedPct}%)` },
                {
                  value: Math.max(0, 100 - spentPct - reservedPct),
                  tone: 'slate',
                  label: `Unallocated (${Math.max(0, 100 - spentPct - reservedPct)}%)`,
                },
              ]}
            />

            <div className="grid gap-3 border-t border-[var(--kante-divider)] pt-4 sm:grid-cols-2">
              <label className="space-y-1 text-[12px] font-semibold">
                <span className="flex justify-between">
                  <span>Spent</span>
                  <span className="font-mono tabular-nums">{spentPct}%</span>
                </span>
                <input
                  type="range"
                  min={0}
                  max={70}
                  value={spentPct}
                  onChange={(e) => setSpentPct(Number(e.target.value))}
                  className="w-full accent-[#047857]"
                />
              </label>
              <label className="space-y-1 text-[12px] font-semibold">
                <span className="flex justify-between">
                  <span>Allocated</span>
                  <span className="font-mono tabular-nums">{reservedPct}%</span>
                </span>
                <input
                  type="range"
                  min={0}
                  max={Math.max(0, 100 - spentPct)}
                  value={reservedPct}
                  onChange={(e) => setReservedPct(Number(e.target.value))}
                  className="w-full accent-[#F5C518]"
                />
              </label>
            </div>
          </div>
        </section>

        {/* 3. KantePinOtp Playground */}
        <section className="kante-card p-6 space-y-6">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <h2 className="font-display text-[20px] font-bold tracking-[-0.02em]">
                04 · Tactile PIN &amp; OTP Playground
              </h2>
              <p className="mt-1 text-[13px] text-[var(--kante-ink-muted)]">
                Try typing, backspacing, arrow keys, or pasting a 4-digit PIN or 6-character code.
              </p>
            </div>
            <KanteStamp tone="gold" showPip={false}>
              Spring pop · zero autoFocus
            </KanteStamp>
          </div>

          <div className="grid gap-8 md:grid-cols-2">
            <KantePinOtp
              id="gallery-pin"
              label="4-digit Crew PIN"
              length={4}
              mode="numeric"
              value={pin}
              onChange={setPin}
              masked={pinMasked}
              showToggle
              onToggleMasked={() => setPinMasked((v) => !v)}
              reducedMotionOverride={reducedMotion}
            />
            <KantePinOtp
              id="gallery-code"
              label="6-character Access Code"
              length={6}
              mode="alphanumeric"
              value={code}
              onChange={setCode}
              reducedMotionOverride={reducedMotion}
            />
          </div>
        </section>

        {/* 4. Navigation — AppBar, Floating Pill Dock & Spring Rail */}
        <section className="grid gap-6 lg:grid-cols-12">
          <div className="kante-card p-6 space-y-4 lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h2 className="font-display text-[20px] font-bold tracking-[-0.02em]">
                  05 · Editorial AppBar &amp; Floating Pill Dock
                </h2>
                <p className="mt-1 text-[13px] text-[var(--kante-ink-muted)]">
                  Click tabs to watch the gold pill glide via <code>motion layoutId</code>.
                </p>
              </div>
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
                title={TAB_TITLES[dockTab]}
                subtitle="AY 2026-2027"
                isOnline={online}
                initials="MA"
                accountName="Mark Lloyd Añabeza"
                accountMeta="Governor · BSIT 2B"
                groupLabel="Executive Committee"
                groupTone="gold"
                onSignOut={() => setSheetOpen(true)}
              />

              <div className="flex min-h-[160px] flex-col items-center justify-center p-6 text-center">
                <p className="font-mono text-[11px] uppercase tracking-wider text-[var(--kante-ink-muted)]">
                  Active route
                </p>
                <p className="mt-1 font-display text-[24px] font-bold tracking-[-0.02em]">
                  {TAB_TITLES[dockTab]} View
                </p>
              </div>

              <div className="p-3 pt-0">
                <KanteFloatingDock
                  items={NAV_ITEMS}
                  activeKey={dockTab}
                  onSelect={setDockTab}
                  layoutId="gallery-dock-active"
                  reducedMotionOverride={reducedMotion}
                />
              </div>
            </div>
          </div>

          <div className="kante-card p-6 space-y-5 lg:col-span-5">
            <div>
              <h2 className="font-display text-[20px] font-bold tracking-[-0.02em]">
                06 · Spring Rail, Alerts &amp; Sheet
              </h2>
              <p className="mt-1 text-[13px] text-[var(--kante-ink-muted)]">
                Desktop navigation matches the floating dock physics.
              </p>
            </div>

            <div className="rounded-[10px] border border-[var(--kante-divider)] bg-[var(--kante-paper)] p-2.5">
              <KanteRailNav
                items={NAV_ITEMS}
                activeKey={railTab}
                onSelect={setRailTab}
                layoutId="gallery-rail-active"
              />
            </div>

            <div className="space-y-2.5">
              <KanteAlert tone="success" title="Synced with ledger">
                All section allocations reconcile cleanly at 100%.
              </KanteAlert>
              <KanteAlert tone="warning" title="Receipt pending">
                Logistics submitted a purchase draft awaiting photo attachment.
              </KanteAlert>
            </div>

            <button
              type="button"
              onClick={() => setSheetOpen(true)}
              className="kante-btn kante-btn-gold w-full"
            >
              <Layers size={15} aria-hidden="true" />
              <span>Open KanteSheet Drawer</span>
            </button>
          </div>
        </section>

        {/* 5. Form Pickers — Select, DatePicker & TimePicker (PHT) */}
        <section className="kante-card p-6 space-y-5">
          <div className="flex flex-wrap items-start justify-between gap-2">
            <div>
              <h2 className="font-display text-[20px] font-bold tracking-[-0.02em]">
                07 · Pickers (Select, Date &amp; Time PHT)
              </h2>
              <p className="mt-1 text-[13px] text-[var(--kante-ink-muted)]">
                Searchable bottom-sheet promotion, 6×7 calendar grid with presets, and 12h PHT windows.
              </p>
            </div>
            <KanteStamp tone="cobalt">New in v0.2.0</KanteStamp>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            <KanteSelect
              id="demo-kante-select"
              label="Committee"
              value={selectedCommittee}
              onChange={setSelectedCommittee}
              searchable
              options={[
                { value: 'exec', label: 'Executive Committee', sublabel: 'Fee exempt officers', tone: 'gold' },
                { value: 'comm', label: 'Communications', sublabel: 'Design & social media', tone: 'cobalt' },
                { value: 'log', label: 'Logistics', sublabel: 'Purchasing & receipts', tone: 'emerald' },
                { value: 'tech', label: 'Technical Affairs', sublabel: 'AV & systems', tone: 'slate' },
                { value: 'fin', label: 'Finance', sublabel: 'Collections & ledger', tone: 'orange' },
              ]}
            />
            <KanteDatePicker
              id="demo-kante-date"
              label="Event date"
              value={selectedDate}
              onChange={setSelectedDate}
            />
            <KanteTimePicker
              id="demo-kante-time"
              label="Time window (PHT)"
              value={selectedTime}
              onChange={setSelectedTime}
            />
          </div>
        </section>
      </main>

      <KanteSheet
        open={sheetOpen}
        onOpenChange={setSheetOpen}
        title="KanteSheet Preview"
        description="Accessible Base UI Dialog drawer with bottom-sheet mobile ergonomics and hard offset border."
      >
        <div className="space-y-4">
          <KanteAlert tone="info" title="Keyboard & screen-reader safe">
            Press Escape or click the backdrop to close smoothly. Focus returns to the trigger
            automatically.
          </KanteAlert>
          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setSheetOpen(false)}
              className="kante-btn kante-btn-gold"
            >
              Got it
            </button>
          </div>
        </div>
      </KanteSheet>
    </div>
  );
}
