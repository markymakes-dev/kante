import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, BookOpen, Bot, Check, ExternalLink, FileCode2, Play, RotateCcw } from 'lucide-react';
import {
  KANTE_MOTION,
  KanteAlert,
  KanteStamp,
  KanteSwatchLabel,
  resolveKanteTransition,
} from '../../packages/kante/components';
import {
  ACCENT_PRESETS,
  CANVAS_PRESETS,
  NEUTRAL_SCALE,
  type DocPageId,
  type KanteAccent,
  type KanteCanvasMaterial,
} from './docsData';
import { CodeBlock } from './CodeBlock';

const QUICK_INSTALL_CODE = `/* 1. Import Kante tokens in src/main.tsx or src/styles.css */
@import "./packages/kante/tokens.css";

/* 2. Copy primitives directly (or install via shadcn registry.json) */
import {
  KanteNumberField,
  KantePinOtp,
  KanteSheet,
  KanteStamp,
  KanteToggle,
  KANTE_MOTION,
} from "./packages/kante/components";`;

const MOTION_USAGE_CODE = `import { motion } from 'motion/react';
import { KANTE_MOTION, resolveKanteTransition } from './packages/kante/motion';

// Geometry / layout shifts use damped springs (Spatial)
<motion.span layoutId="dock-pill" transition={KANTE_MOTION.spatialDefault} />

// Opacity, color & overlays use zero-bounce curves (Effects)
<motion.div
  initial={{ opacity: 0 }}
  animate={{ opacity: 1 }}
  transition={resolveKanteTransition('effectsDefault', reducedMotion)}
/>`;

export function OverviewPage({ onNavigate }: { onNavigate: (id: DocPageId) => void }) {
  return (
    <div className="space-y-10">
      <section className="space-y-5">
        <div className="flex flex-wrap items-center gap-2">
          <KanteStamp variant="gold">Dual-Mode Swiss Design System</KanteStamp>
          <KanteStamp tone="cobalt">v2.0.0</KanteStamp>
          <KanteStamp tone="emerald">Expressive + Workspace</KanteStamp>
        </div>

        <h1 className="font-display text-[32px] font-bold leading-[1.06] tracking-[-0.03em] sm:text-[48px]">
          Crisp edges. Mechanical springs. Calm dashboards.
        </h1>

        <p className="max-w-2xl text-[15px] leading-relaxed text-[var(--kante-ink-muted)] sm:text-[16.5px]">
          <strong>Kante</strong> (German for <em>edge</em>) pairs Swiss International grid rigor
          with dual surface modes (<strong>Expressive</strong> for brand/action surfaces,{' '}
          <strong>Workspace</strong> for quiet high-density consoles), 4 light canvas materials,
          fixed Matte Slate PCB Dark Mode, and AI-ready distribution.
        </p>

        <div className="flex flex-wrap gap-2.5 pt-1">
          <button
            type="button"
            onClick={() => onNavigate('workspace-lab')}
            className="kante-btn kante-btn-accent min-h-[44px]"
          >
            <span>Open Dashboard &amp; Material Lab</span>
            <ArrowRight size={15} aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => onNavigate('number-field')}
            className="kante-btn kante-btn-surface min-h-[44px]"
          >
            <span>Explore Components</span>
          </button>
        </div>
      </section>

      <section className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {[
          { label: 'Exported Primitives', value: '60+', note: '37 live docs pages' },
          { label: 'Surface Modes', value: '2', note: 'Expressive & Workspace' },
          { label: 'Light Canvases', value: '4', note: 'Paper · Stone · Chalk · Swiss' },
          { label: 'Page Blocks', value: '7', note: 'Includes Console showcase' },
        ].map((stat) => (
          <div key={stat.label} className="kante-card-sm p-4 space-y-1">
            <p className="font-mono text-[10.5px] font-bold uppercase tracking-wider text-[var(--kante-ink-muted)]">
              {stat.label}
            </p>
            <p className="font-display text-[28px] font-bold leading-none tabular-nums">
              {stat.value}
            </p>
            <p className="text-[11.5px] text-[var(--kante-ink-muted)]">{stat.note}</p>
          </div>
        ))}
      </section>

      <section className="space-y-3">
        <h2 className="font-display text-[22px] font-bold tracking-[-0.02em]">Quick Start</h2>
        <CodeBlock code={QUICK_INSTALL_CODE} label="src/main.tsx" language="tsx" />
      </section>

      <section className="grid gap-4 md:grid-cols-3">
        <a
          href="/llms.txt"
          target="_blank"
          rel="noreferrer"
          className="kante-card-sm flex flex-col justify-between gap-3 p-5 transition-transform hover:-translate-y-0.5"
        >
          <div className="space-y-2">
            <div className="inline-flex h-9 w-9 items-center justify-center rounded-[8px] border-[1.5px] border-[#121826] bg-[var(--kante-accent)] text-[var(--kante-accent-fg)]">
              <Bot size={17} aria-hidden="true" />
            </div>
            <h3 className="font-display text-[16px] font-bold">llms.txt</h3>
            <p className="text-[12.5px] leading-relaxed text-[var(--kante-ink-muted)]">
              Astryx-inspired compact AI coding guide listing every token, invariant, and prop signature.
            </p>
          </div>
          <span className="inline-flex items-center gap-1 font-mono text-[11.5px] font-bold text-[var(--kante-cobalt-text)]">
            Open /llms.txt <ExternalLink size={12} aria-hidden="true" />
          </span>
        </a>

        <a
          href="/registry.json"
          target="_blank"
          rel="noreferrer"
          className="kante-card-sm flex flex-col justify-between gap-3 p-5 transition-transform hover:-translate-y-0.5"
        >
          <div className="space-y-2">
            <div className="inline-flex h-9 w-9 items-center justify-center rounded-[8px] border-[1.5px] border-[#121826] bg-[var(--kante-surface-subtle)] text-[var(--kante-ink)]">
              <FileCode2 size={17} aria-hidden="true" />
            </div>
            <h3 className="font-display text-[16px] font-bold">registry.json</h3>
            <p className="text-[12.5px] leading-relaxed text-[var(--kante-ink-muted)]">
              shadcn CLI v4 compatible item manifest for installing individual Kante primitives.
            </p>
          </div>
          <span className="inline-flex items-center gap-1 font-mono text-[11.5px] font-bold text-[var(--kante-cobalt-text)]">
            Open /registry.json <ExternalLink size={12} aria-hidden="true" />
          </span>
        </a>

        <button
          type="button"
          onClick={() => onNavigate('tokens')}
          className="kante-card-sm flex flex-col justify-between gap-3 p-5 text-left transition-transform hover:-translate-y-0.5 cursor-pointer"
        >
          <div className="space-y-2">
            <div className="inline-flex h-9 w-9 items-center justify-center rounded-[8px] border-[1.5px] border-[#121826] bg-[var(--kante-surface-subtle)] text-[var(--kante-ink)]">
              <BookOpen size={17} aria-hidden="true" />
            </div>
            <h3 className="font-display text-[16px] font-bold">W3C DTCG 2025.10</h3>
            <p className="text-[12.5px] leading-relaxed text-[var(--kante-ink-muted)]">
              Searchable token directory synced with <code>packages/kante/tokens.dtcg.json</code>.
            </p>
          </div>
          <span className="inline-flex items-center gap-1 font-mono text-[11.5px] font-bold text-[var(--kante-cobalt-text)]">
            Browse Tokens <ArrowRight size={12} aria-hidden="true" />
          </span>
        </button>
      </section>

      <section className="space-y-3">
        <div className="space-y-1">
          <h2 className="font-display text-[22px] font-bold tracking-[-0.02em]">
            12-System Benchmark Summary
          </h2>
          <p className="text-[13.5px] text-[var(--kante-ink-muted)]">
            Key engineering patterns distilled from industry standards into Kante v2.0.0.
          </p>
        </div>

        <div className="max-w-full overflow-x-auto rounded-[10px] border border-[var(--kante-border)] bg-[var(--kante-surface)]">
          <table className="w-full min-w-[540px] border-collapse text-left text-[12.5px]">
            <thead>
              <tr className="border-b border-[var(--kante-border)] bg-[var(--kante-surface-subtle)] font-mono text-[11px] font-bold uppercase tracking-wider text-[var(--kante-ink-muted)]">
                <th className="px-3.5 py-2.5">System / Standard</th>
                <th className="px-3.5 py-2.5">Adopted into Kante</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--kante-divider)]">
              {[
                ['W3C DTCG 2025.10', '3-tier token schema (Primitive → Semantic → Component) in tokens.dtcg.json'],
                ['IBM Carbon & Fluent 2', 'Dual Surface Modes: Expressive (brand/auth) vs. Workspace (1px hairline dashboards)'],
                ['Braun / Geist / Stripe', '4 light canvas materials (Paper, Braun Stone, Cool Chalk, Swiss White) & high data-ink ratio'],
                ['Radix Colors', '12-step OKLCH neutral scale with Matte Slate PCB silkscreen dark borders'],
                ['Material 3 Expressive', 'Spatial (spring) vs. Effects (zero-bounce cubic) motion grammar'],
                ['shadcn/ui + Base UI', 'Copy-and-own registry.json, @base-ui/react headless a11y, data-slot hooks'],
                ['Apple HIG / WCAG 2.2', '44px mobile touch target floor & single gold focus ring guarantee'],
              ].map(([system, adopted]) => (
                <tr key={system}>
                  <td className="whitespace-nowrap px-3.5 py-2.5 font-bold text-[var(--kante-ink)]">
                    {system}
                  </td>
                  <td className="px-3.5 py-2.5 text-[var(--kante-ink-muted)]">{adopted}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}

export function ColorsPage({
  dark,
  accent,
  onAccentChange,
  canvas,
  onCanvasChange,
}: {
  dark: boolean;
  accent: KanteAccent;
  onAccentChange: (next: KanteAccent) => void;
  canvas: KanteCanvasMaterial;
  onCanvasChange: (next: KanteCanvasMaterial) => void;
}) {
  const [copiedToken, setCopiedToken] = useState<string | null>(null);

  const copy = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedToken(text);
      window.setTimeout(() => setCopiedToken((prev) => (prev === text ? null : prev)), 1500);
    } catch {
      // Clipboard unavailable
    }
  };

  return (
    <div className="space-y-9">
      <section className="space-y-3">
        <div className="flex flex-wrap items-center gap-2">
          <KanteStamp tone="gold">Foundations</KanteStamp>
          <KanteStamp tone="emerald">OKLCH · Zero !important</KanteStamp>
        </div>
        <h1 className="font-display text-[30px] font-bold tracking-[-0.03em] sm:text-[38px]">
          Colors, Canvases &amp; Polarity
        </h1>
        <p className="max-w-2xl text-[14.5px] leading-relaxed text-[var(--kante-ink-muted)]">
          Kante v2.0 ships 4 selectable light canvas materials plus a fixed{' '}
          <strong>Matte Slate PCB Dark Mode</strong> where resting borders use neutral silkscreen
          hairlines instead of neon-yellow outlines.
        </p>
      </section>

      <section className="space-y-4">
        <div className="space-y-1">
          <h2 className="font-display text-[20px] font-bold">4 Light Canvas Materials</h2>
          <p className="text-[13px] text-[var(--kante-ink-muted)]">
            Click any swatch to switch <code>data-canvas</code> live across the entire catalog.
          </p>
        </div>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {CANVAS_PRESETS.map((preset) => {
            const active = !dark && canvas === preset.id;
            return (
              <button
                key={preset.id}
                type="button"
                onClick={() => onCanvasChange(preset.id)}
                className={`kante-card-sm flex flex-col gap-2.5 p-3.5 text-left cursor-pointer ${
                  active ? 'ring-2 ring-[var(--kante-accent)] ring-offset-2 ring-offset-[var(--kante-paper)]' : ''
                }`}
              >
                <div
                  className="flex h-12 items-center justify-between rounded-[6px] border px-2.5 font-mono text-[11px] font-bold text-[#121826]"
                  style={{ backgroundColor: preset.hex, borderColor: preset.borderHex }}
                >
                  <span>{preset.hex}</span>
                  {active ? <Check size={14} strokeWidth={2.8} aria-hidden="true" /> : null}
                </div>
                <div className="space-y-0.5">
                  <div className="flex items-center gap-1.5">
                    <span className="font-display text-[13.5px] font-bold text-[var(--kante-ink)]">
                      {preset.label}
                    </span>
                    {preset.recommended ? (
                      <KanteStamp variant="soft" tone="gold" showPip={false}>Top Pick</KanteStamp>
                    ) : null}
                  </div>
                  <p className="text-[11.5px] text-[var(--kante-ink-muted)]">{preset.inspiration}</p>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      <section className="space-y-4">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2 className="font-display text-[20px] font-bold">
            12-Step Neutral Scale ({dark ? 'Matte Slate PCB Dark' : 'Light Polarity'})
          </h2>
          <span className="font-mono text-[11.5px] text-[var(--kante-ink-muted)]">
            {copiedToken ? `Copied ${copiedToken}` : 'Click any step to copy CSS variable'}
          </span>
        </div>

        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-4">
          {NEUTRAL_SCALE.map((s) => {
            const hex = dark ? s.darkHex : s.lightHex;
            const oklch = dark ? s.darkOklch : s.lightOklch;
            const varCall = `var(--kante-neutral-${s.step})`;
            const isCopied = copiedToken === varCall;
            return (
              <button
                key={s.step}
                type="button"
                onClick={() => void copy(varCall)}
                className="kante-card-sm flex flex-col gap-2.5 p-3 text-left transition-transform hover:-translate-y-0.5 cursor-pointer"
              >
                <div
                  className="flex h-12 w-full items-start justify-between rounded-[6px] border-[1.5px] border-[var(--kante-border)] p-1.5"
                  style={{ backgroundColor: oklch }}
                >
                  <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-[3px] border border-[#121826] bg-white px-1 font-mono text-[10px] font-bold text-[#121826]">
                    {s.step}
                  </span>
                  {s.badge ? (
                    <span className="rounded-[3px] border border-[#121826] bg-[#F5C518] px-1 font-mono text-[9.5px] font-bold text-[#121826]">
                      {s.badge}
                    </span>
                  ) : isCopied ? (
                    <span className="inline-flex h-5 w-5 items-center justify-center rounded-[3px] border border-[#121826] bg-[#047857] text-white">
                      <Check size={11} />
                    </span>
                  ) : null}
                </div>
                <div className="min-w-0 space-y-0.5">
                  <p className="truncate text-[12px] font-bold text-[var(--kante-ink)]">{s.role}</p>
                  <p className="truncate font-mono text-[10.5px] text-[var(--kante-ink-muted)]">
                    {hex} · --kante-neutral-{s.step}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      <section className="space-y-4">
        <div className="space-y-1">
          <h2 className="font-display text-[20px] font-bold">
            Single-Knob Swiss 5-Ink Accent Palette
          </h2>
          <p className="text-[13px] text-[var(--kante-ink-muted)]">
            Click any ink below to switch <code>data-accent</code> live across the entire site.
            Purple and violet are intentionally excluded from the brand ramp.
          </p>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {ACCENT_PRESETS.map((preset) => {
            const active = accent === preset.id;
            return (
              <button
                key={preset.id}
                type="button"
                onClick={() => onAccentChange(preset.id)}
                className={`kante-card-sm flex flex-col gap-3 p-3.5 text-left transition-transform hover:-translate-y-0.5 cursor-pointer ${
                  active ? 'ring-2 ring-[var(--kante-accent)] ring-offset-2 ring-offset-[var(--kante-paper)]' : ''
                }`}
              >
                <div
                  className="flex h-11 w-full items-center justify-between rounded-[6px] border-[1.5px] border-[#121826] px-2.5 font-mono text-[11px] font-bold"
                  style={{ backgroundColor: preset.hex, color: preset.fg }}
                >
                  <span>{preset.hex}</span>
                  {active ? <Check size={14} strokeWidth={2.8} /> : null}
                </div>
                <div className="space-y-0.5">
                  <KanteSwatchLabel tone={preset.id} label={preset.label} sublabel={preset.role} />
                </div>
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
}

export function TypographyPage() {
  return (
    <div className="space-y-9">
      <section className="space-y-3">
        <KanteStamp tone="gold">Foundations</KanteStamp>
        <h1 className="font-display text-[30px] font-bold tracking-[-0.03em] sm:text-[38px]">
          Typography, Spacing &amp; Concentric Radii
        </h1>
        <p className="max-w-2xl text-[14.5px] leading-relaxed text-[var(--kante-ink-muted)]">
          Three purposeful faces, a strict 4px spacing grid, and mathematically concentric corner
          radii so nested components never look pinched or mismatched.
        </p>
      </section>

      <section className="kante-card space-y-5 p-6">
        <h2 className="font-display text-[20px] font-bold">Type Scale &amp; Families</h2>
        <div className="divide-y divide-[var(--kante-divider)]">
          <div className="py-4">
            <p className="mb-1 font-mono text-[11px] font-bold text-[var(--kante-ink-muted)]">
              Display · Space Grotesk 700 · tracking -0.03em
            </p>
            <p className="font-display text-[32px] font-bold leading-tight tracking-[-0.03em] sm:text-[40px]">
              LevelUpSIDS Ledger 2026
            </p>
          </div>
          <div className="py-4">
            <p className="mb-1 font-mono text-[11px] font-bold text-[var(--kante-ink-muted)]">
              UI Sans · Inter 400–700
            </p>
            <p className="max-w-xl text-[15px] leading-relaxed text-[var(--kante-ink)]">
              Clean humanist grotesque for dense forms, descriptions, and navigation rows. Tuned for
              fast scanning on both 360px mobile screens and desktop consoles.
            </p>
          </div>
          <div className="py-4">
            <p className="mb-1 font-mono text-[11px] font-bold text-[var(--kante-ink-muted)]">
              Mono · JetBrains Mono 500–700 · tabular-nums
            </p>
            <div className="space-y-1 font-mono text-[16px] font-bold tabular-nums">
              <p>₱1,214.00 — Annual SIDS Assessment</p>
              <p>₱ 850.00 — First Semester (70%)</p>
              <p>₱ 364.00 — Second Semester (30%)</p>
            </div>
          </div>
        </div>
      </section>

      <section className="grid gap-6 lg:grid-cols-2">
        <div className="kante-card space-y-4 p-6">
          <div>
            <h2 className="font-display text-[20px] font-bold">Concentric Corner Law</h2>
            <p className="mt-1 font-mono text-[12px] text-[var(--kante-ink-muted)]">
              R_inner = R_outer − padding → 16px − 6px = 10px
            </p>
          </div>
          <div className="rounded-[16px] border-[1.5px] border-[var(--kante-border)] bg-[var(--kante-surface-subtle)] p-[6px] shadow-[3px_3px_0_var(--kante-shadow)]">
            <div className="flex min-h-[88px] items-center justify-between rounded-[10px] border-[1.5px] border-[#121826] bg-[var(--kante-accent)] px-4 text-[var(--kante-accent-fg)]">
              <div>
                <p className="font-display text-[15px] font-bold">Inner Active Pill</p>
                <p className="font-mono text-[11px]">radius: 10px</p>
              </div>
              <span className="rounded-[4px] border border-[#121826] bg-white px-2 py-0.5 font-mono text-[10.5px] font-bold text-[#121826]">
                Outer: 16px · pad: 6px
              </span>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-2.5 pt-2 sm:grid-cols-4">
            {[
              { name: 'Swatch', px: '2px' },
              { name: 'Stamp', px: '4px' },
              { name: 'Control', px: '8px' },
              { name: 'Card', px: '10px' },
            ].map((r) => (
              <div
                key={r.name}
                className="flex flex-col items-center gap-1 border-[1.5px] border-[var(--kante-border)] bg-[var(--kante-surface)] p-3"
                style={{ borderRadius: r.px }}
              >
                <span className="font-mono text-[12px] font-bold">{r.px}</span>
                <span className="text-[11px] text-[var(--kante-ink-muted)]">{r.name}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="kante-card space-y-4 p-6">
          <div>
            <h2 className="font-display text-[20px] font-bold">Architectural Chamfer</h2>
            <p className="mt-1 text-[13px] text-[var(--kante-ink-muted)]">
              Reserved for signature marks, empty-state icon tiles, and hero stamps — never inside
              dense data tables.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-4 pt-2">
            <div className="kante-chamfer inline-flex h-16 w-16 items-center justify-center border-[1.5px] border-[#121826] bg-[var(--kante-gold)] font-mono text-[22px] font-bold text-[#121826]">
              K
            </div>
            <div className="kante-chamfer inline-flex h-16 items-center border-[1.5px] border-[#121826] bg-[#121826] px-5 font-display text-[16px] font-bold text-[#F4F1E8]">
              .kante-chamfer
            </div>
          </div>
          <KanteAlert tone="info" title="4px Spacing Rhythm">
            Every gap, padding, and control height snaps to multiples of 4px (<code>8, 12, 16, 20, 24, 32, 44px</code>).
          </KanteAlert>
        </div>
      </section>
    </div>
  );
}

export function MotionPage({ reducedMotion }: { reducedMotion: boolean }) {
  const [triggered, setTriggered] = useState(false);

  const tracks = [
    { name: 'spatialFast', label: 'Spatial Fast', spec: 'spring 520 / 24', kind: 'spring' as const, desc: 'PIN/OTP pop, toggles, chips' },
    { name: 'spatialDefault', label: 'Spatial Default', spec: 'spring 460 / 32', kind: 'spring' as const, desc: 'Dock pill glide, rail nav' },
    { name: 'spatialSlow', label: 'Spatial Slow', spec: 'spring 240 / 26', kind: 'spring' as const, desc: 'Sheets, drawers, panels' },
    { name: 'effectsFast', label: 'Effects Fast', spec: '120ms cubic', kind: 'effect' as const, desc: 'Hover tints & focus ring' },
    { name: 'effectsDefault', label: 'Effects Default', spec: '180ms cubic', kind: 'effect' as const, desc: 'Backdrops & fades' },
  ] as const;

  return (
    <div className="space-y-9">
      <section className="space-y-3">
        <div className="flex flex-wrap items-center gap-2">
          <KanteStamp tone="gold">Foundations</KanteStamp>
          <KanteStamp tone={reducedMotion ? 'orange' : 'emerald'}>
            {reducedMotion ? 'Reduced Motion Active' : 'Expressive Physics Active'}
          </KanteStamp>
        </div>
        <h1 className="font-display text-[30px] font-bold tracking-[-0.03em] sm:text-[38px]">
          Motion Physics (Spatial vs. Effects)
        </h1>
        <p className="max-w-2xl text-[14.5px] leading-relaxed text-[var(--kante-ink-muted)]">
          Inspired by Material 3 Expressive, Kante separates bouncy <strong>Spatial</strong> springs
          (movement &amp; scale) from zero-bounce <strong>Effects</strong> curves (opacity &amp;
          color). Toggle <strong>Motion</strong> in the top bar to compare Expressive vs. Reduced
          live.
        </p>
      </section>

      <section className="kante-card space-y-5 p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="font-display text-[19px] font-bold">Interactive Physics Sandbox</h2>
            <p className="text-[12.5px] text-[var(--kante-ink-muted)]">
              Compare every preset side-by-side in real time.
            </p>
          </div>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setTriggered((v) => !v)}
              className="kante-btn kante-btn-accent min-h-[44px]"
            >
              {triggered ? <RotateCcw size={15} /> : <Play size={15} />}
              <span>{triggered ? 'Reset Tracks' : 'Trigger Physics'}</span>
            </button>
          </div>
        </div>

        <div className="space-y-4 border-t border-[var(--kante-divider)] pt-4">
          {tracks.map((track) => (
            <div key={track.name} className="space-y-1.5">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="font-mono text-[12.5px] font-bold">{track.label}</span>
                  <KanteStamp tone={track.kind === 'spring' ? 'cobalt' : 'emerald'} showPip={false}>
                    {track.spec}
                  </KanteStamp>
                </div>
                <span className="text-[11.5px] text-[var(--kante-ink-muted)]">{track.desc}</span>
              </div>

              <div className="relative h-12 w-full overflow-hidden rounded-[8px] border-[1.5px] border-[var(--kante-border)] bg-[var(--kante-surface-subtle)] px-1.5 py-1.5">
                {track.kind === 'spring' ? (
                  <motion.div
                    animate={{ x: triggered ? 'calc(100% - 4px)' : '0%' }}
                    transition={resolveKanteTransition(track.name, reducedMotion)}
                    style={{ width: '100%' }}
                    className="pointer-events-none flex h-full items-center"
                  >
                    <div className="h-8 w-8 rounded-[6px] border-[1.5px] border-[#121826] bg-[var(--kante-accent)] shadow-[2px_2px_0_#121826]" />
                  </motion.div>
                ) : (
                  <div className="flex h-full items-center gap-3 px-2">
                    <motion.div
                      animate={{ opacity: triggered ? 1 : 0.18 }}
                      transition={resolveKanteTransition(track.name, reducedMotion)}
                      className="h-8 flex-1 rounded-[6px] border-[1.5px] border-[#121826] bg-[#047857]"
                    />
                    <span className="font-mono text-[11px] font-bold text-[var(--kante-ink-muted)]">
                      {triggered ? 'opacity: 1' : 'opacity: 0.18'}
                    </span>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="space-y-3">
        <h2 className="font-display text-[20px] font-bold">Usage</h2>
        <CodeBlock code={MOTION_USAGE_CODE} label="packages/kante/motion.ts" language="tsx" />
        <p className="font-mono text-[11.5px] text-[var(--kante-ink-muted)]">
          Raw presets exported from <code>KANTE_MOTION</code>: spatialFast (
          {KANTE_MOTION.spatialFast.stiffness}/{KANTE_MOTION.spatialFast.damping}), spatialDefault (
          {KANTE_MOTION.spatialDefault.stiffness}/{KANTE_MOTION.spatialDefault.damping}), spatialSlow
          ({KANTE_MOTION.spatialSlow.stiffness}/{KANTE_MOTION.spatialSlow.damping}).
        </p>
      </section>
    </div>
  );
}
