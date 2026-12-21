import { useState } from 'react';
import { Check, Columns2, LayoutDashboard, Moon, Sun } from 'lucide-react';
import {
  KanteAlert,
  KanteDashboardShowcaseBlock,
  KanteStamp,
  KanteSurfaceCompareCard,
} from '../../packages/kante';
import {
  CANVAS_PRESETS,
  type KanteCanvasMaterial,
  type KanteSurfaceMode,
} from './docsData';

export function WorkspaceLabPage({
  surfaceMode,
  onSurfaceModeChange,
  canvas,
  onCanvasChange,
  dark,
  onDarkChange,
}: {
  surfaceMode: KanteSurfaceMode;
  onSurfaceModeChange: (next: KanteSurfaceMode) => void;
  canvas: KanteCanvasMaterial;
  onCanvasChange: (next: KanteCanvasMaterial) => void;
  dark: boolean;
  onDarkChange: (next: boolean) => void;
}) {
  const [viewMode, setViewMode] = useState<'full' | 'compare'>('full');
  const activeCanvas = CANVAS_PRESETS.find((c) => c.id === canvas) ?? CANVAS_PRESETS[0];

  return (
    <div className="space-y-7">
      {/* Header */}
      <section className="space-y-3">
        <div className="flex flex-wrap items-center gap-2">
          <KanteStamp variant="gold">Kante v2.0.0 Lab</KanteStamp>
          <KanteStamp variant="soft" tone="emerald">
            Dual Surface Mode
          </KanteStamp>
          <KanteStamp variant="soft" tone="cobalt">
            4 Light Canvases + Matte PCB Dark
          </KanteStamp>
        </div>
        <h1 className="font-display text-[30px] font-bold leading-[1.08] tracking-[-0.03em] sm:text-[38px]">
          Dashboard &amp; Material Lab
        </h1>
        <p className="max-w-3xl text-[14.5px] leading-relaxed text-[var(--kante-ink-muted)]">
          Toggle between <strong>Expressive</strong> (bold Swiss Neo-Brutalism) and{' '}
          <strong>Workspace</strong> (quiet 1px hairlines, zero resting shadows, dense ledger rows),
          test all four light canvas materials, and inspect the fixed{' '}
          <strong>Matte Slate PCB Dark Mode</strong> on a live LevelUpSIDS Console dashboard.
        </p>
      </section>

      {/* Live Control Deck */}
      <section className="kante-card-sm space-y-4 p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          {/* Surface Mode Switch */}
          <div className="space-y-1.5">
            <p className="font-mono text-[10.5px] font-bold uppercase tracking-wider text-[var(--kante-ink-muted)]">
              1. Surface Mode
            </p>
            <div className="inline-flex rounded-[8px] border border-[var(--kante-divider)] bg-[var(--kante-surface-subtle)] p-1">
              {(['expressive', 'workspace'] as const).map((mode) => {
                const active = surfaceMode === mode;
                return (
                  <button
                    key={mode}
                    type="button"
                    aria-pressed={active}
                    onClick={() => onSurfaceModeChange(mode)}
                    className={`min-h-[34px] rounded-[6px] px-3 font-mono text-[11.5px] font-bold capitalize transition-colors cursor-pointer ${
                      active
                        ? 'bg-[var(--kante-accent)] text-[var(--kante-accent-fg)] border border-[#121826]/60'
                        : 'border border-transparent text-[var(--kante-ink-muted)] hover:text-[var(--kante-ink)]'
                    }`}
                  >
                    {mode}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Polarity Switch */}
          <div className="space-y-1.5">
            <p className="font-mono text-[10.5px] font-bold uppercase tracking-wider text-[var(--kante-ink-muted)]">
              2. Polarity
            </p>
            <div className="inline-flex rounded-[8px] border border-[var(--kante-divider)] bg-[var(--kante-surface-subtle)] p-1">
              <button
                type="button"
                aria-pressed={!dark}
                onClick={() => onDarkChange(false)}
                className={`inline-flex min-h-[34px] items-center gap-1.5 rounded-[6px] px-3 font-mono text-[11.5px] font-bold cursor-pointer ${
                  !dark
                    ? 'bg-[var(--kante-surface)] text-[var(--kante-ink)] border border-[var(--kante-divider)]'
                    : 'border border-transparent text-[var(--kante-ink-muted)] hover:text-[var(--kante-ink)]'
                }`}
              >
                <Sun size={13} aria-hidden="true" />
                <span>Light</span>
              </button>
              <button
                type="button"
                aria-pressed={dark}
                onClick={() => onDarkChange(true)}
                className={`inline-flex min-h-[34px] items-center gap-1.5 rounded-[6px] px-3 font-mono text-[11.5px] font-bold cursor-pointer ${
                  dark
                    ? 'bg-[#0E1117] text-[#F4F1E8] border border-white/20'
                    : 'border border-transparent text-[var(--kante-ink-muted)] hover:text-[var(--kante-ink)]'
                }`}
              >
                <Moon size={13} aria-hidden="true" />
                <span>Matte PCB Dark</span>
              </button>
            </div>
          </div>

          {/* View Mode Switch */}
          <div className="space-y-1.5">
            <p className="font-mono text-[10.5px] font-bold uppercase tracking-wider text-[var(--kante-ink-muted)]">
              3. Layout View
            </p>
            <div className="inline-flex rounded-[8px] border border-[var(--kante-divider)] bg-[var(--kante-surface-subtle)] p-1">
              <button
                type="button"
                aria-pressed={viewMode === 'full'}
                onClick={() => setViewMode('full')}
                className={`inline-flex min-h-[34px] items-center gap-1.5 rounded-[6px] px-3 font-mono text-[11.5px] font-bold cursor-pointer ${
                  viewMode === 'full'
                    ? 'bg-[var(--kante-surface)] text-[var(--kante-ink)] border border-[var(--kante-divider)]'
                    : 'border border-transparent text-[var(--kante-ink-muted)] hover:text-[var(--kante-ink)]'
                }`}
              >
                <LayoutDashboard size={13} aria-hidden="true" />
                <span>Full Console</span>
              </button>
              <button
                type="button"
                aria-pressed={viewMode === 'compare'}
                onClick={() => setViewMode('compare')}
                className={`inline-flex min-h-[34px] items-center gap-1.5 rounded-[6px] px-3 font-mono text-[11.5px] font-bold cursor-pointer ${
                  viewMode === 'compare'
                    ? 'bg-[var(--kante-surface)] text-[var(--kante-ink)] border border-[var(--kante-divider)]'
                    : 'border border-transparent text-[var(--kante-ink-muted)] hover:text-[var(--kante-ink)]'
                }`}
              >
                <Columns2 size={13} aria-hidden="true" />
                <span>Side-by-Side</span>
              </button>
            </div>
          </div>
        </div>

        {/* 4 Light Canvas Material Swatches */}
        <div className="space-y-2 border-t border-[var(--kante-divider)] pt-4">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <p className="font-mono text-[10.5px] font-bold uppercase tracking-wider text-[var(--kante-ink-muted)]">
              4. Light Canvas Material {dark ? '(Click any swatch to preview in Light Mode)' : `(Active: ${activeCanvas.label} · ${activeCanvas.hex})`}
            </p>
            <span className="text-[12px] text-[var(--kante-ink-muted)]">
              {surfaceMode === 'workspace'
                ? 'Workspace: 1px hairline, zero resting shadows, compact rows.'
                : 'Expressive: 1.5px ink edge, hard offset shadows, bold stamps.'}
            </span>
          </div>

          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
            {CANVAS_PRESETS.map((preset) => {
              const active = !dark && canvas === preset.id;
              return (
                <button
                  key={preset.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => {
                    onCanvasChange(preset.id);
                    if (dark) onDarkChange(false);
                  }}
                  className={`flex flex-col gap-2.5 rounded-[10px] border p-3 text-left transition-colors cursor-pointer ${
                    active
                      ? 'border-[var(--kante-accent)] bg-[color-mix(in_srgb,var(--kante-accent)_8%,var(--kante-surface))] ring-1 ring-[var(--kante-accent)]'
                      : 'border-[var(--kante-divider)] bg-[var(--kante-surface)] hover:border-[var(--kante-border)]'
                  }`}
                >
                  {/* Mini canvas-to-card swatch preview */}
                  <div
                    className="flex h-14 w-full items-center justify-between gap-2 rounded-[7px] border p-2"
                    style={{
                      backgroundColor: preset.hex,
                      borderColor: preset.borderHex,
                    }}
                  >
                    <div
                      className="flex h-full flex-1 items-center gap-1.5 rounded-[5px] border px-2"
                      style={{
                        backgroundColor: preset.surfaceHex,
                        borderColor: preset.borderHex,
                      }}
                    >
                      <span className="h-2.5 w-2.5 shrink-0 rounded-[2px] bg-[#F5C518] border border-[#121826]/40" />
                      <span
                        className="h-1.5 flex-1 rounded-[2px]"
                        style={{ backgroundColor: preset.subtleHex }}
                      />
                    </div>
                    {active ? (
                      <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-[4px] bg-[#121826] text-[#F5C518]">
                        <Check size={12} strokeWidth={3} aria-hidden="true" />
                      </span>
                    ) : null}
                  </div>

                  <div className="min-w-0 space-y-0.5">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="font-display text-[13.5px] font-bold text-[var(--kante-ink)]">
                        {preset.label}
                      </span>
                      <span className="font-mono text-[10.5px] font-semibold text-[var(--kante-ink-muted)]">
                        {preset.hex}
                      </span>
                      {preset.recommended ? (
                        <KanteStamp variant="soft" tone="gold" showPip={false}>
                          Top Pick
                        </KanteStamp>
                      ) : null}
                    </div>
                    <p className="text-[11.5px] leading-snug text-[var(--kante-ink-muted)]">
                      {preset.inspiration}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {dark ? (
        <KanteAlert tone="info" title="Matte Slate PCB Dark Mode Fix Active">
          In Kante v1.0, <code>[data-theme=&quot;dark&quot;]</code> mapped <code>--kante-border</code>{' '}
          to <code>var(--kante-accent)</code>, turning every resting card border neon yellow. In v2.0,
          resting borders use calm neutral silkscreen hairlines (<code>rgba(244,241,232,0.12)</code>{' '}
          in Workspace, <code>0.26</code> in Expressive) while CIDS Gold is reserved strictly for
          active nav, focus rings, and primary CTAs.
        </KanteAlert>
      ) : null}

      {/* Main Live Preview */}
      {viewMode === 'full' ? (
        <section className="space-y-2.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="font-display text-[18px] font-bold text-[var(--kante-ink)]">
              Live Console Dashboard Preview ({dark ? 'Matte PCB Dark' : activeCanvas.label} · {surfaceMode})
            </h2>
            <span className="font-mono text-[11px] text-[var(--kante-ink-muted)]">
              Try clicking filter chips, &ldquo;Inspect&rdquo;, or &ldquo;Record payment&rdquo;.
            </span>
          </div>
          <KanteDashboardShowcaseBlock />
        </section>
      ) : (
        <section className="space-y-3">
          <div className="space-y-0.5">
            <h2 className="font-display text-[18px] font-bold text-[var(--kante-ink)]">
              Side-by-Side Comparison ({dark ? 'Matte PCB Dark' : activeCanvas.label})
            </h2>
            <p className="text-[12.5px] text-[var(--kante-ink-muted)]">
              Exact same KPIs, filters, buttons, and table rendered under both modes simultaneously.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-5 xl:grid-cols-2">
            <KanteSurfaceCompareCard
              mode="expressive"
              title="Expressive Mode"
              subtitle="1.5px ink border + hard offset shadows + paper stamps"
            />
            <KanteSurfaceCompareCard
              mode="workspace"
              title="Workspace Mode"
              subtitle="1px quiet hairline + zero resting shadows + soft LED stamps"
            />
          </div>
        </section>
      )}

      {/* Rulebook */}
      <section className="space-y-3">
        <h2 className="font-display text-[20px] font-bold tracking-[-0.02em]">
          When to Use Expressive vs. Workspace
        </h2>
        <div className="overflow-x-auto rounded-[10px] border border-[var(--kante-divider)] bg-[var(--kante-surface)]">
          <table className="w-full min-w-[540px] border-collapse text-left text-[12.5px]">
            <thead>
              <tr className="border-b border-[var(--kante-divider)] bg-[var(--kante-surface-subtle)] font-mono text-[10.5px] font-bold uppercase tracking-wider text-[var(--kante-ink-muted)]">
                <th className="px-4 py-2.5">Dimension</th>
                <th className="px-4 py-2.5">Expressive (`data-surface=&quot;expressive&quot;`)</th>
                <th className="px-4 py-2.5">Workspace (`data-surface=&quot;workspace&quot;`)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--kante-divider)]">
              {[
                ['Best For', 'Home, Clearance lookup, Crew, Slips, Auth Gates', 'Console dashboard, Student ledger, Budgets, Settings'],
                ['Resting Borders', '1.5px solid #121826 (chalk in dark)', '1px canvas-matched hairline (12% chalk in dark)'],
                ['Resting Shadows', '2px–3px hard offset shadows', 'None — contrast separates layers'],
                ['Focal Accents', 'Bold across cards, stamps & buttons', 'Strictly primary CTAs, active nav & focus rings'],
                ['Table Badges', 'Crisp bordered paper stamps', 'Quiet soft-tinted LED-pip stamps'],
                ['Density', 'Relaxed cards & 10px table cells', 'Compact 14px cards & 7px dense table rows'],
              ].map(([dim, exp, ws]) => (
                <tr key={dim}>
                  <td className="whitespace-nowrap px-4 py-2.5 font-bold text-[var(--kante-ink)]">{dim}</td>
                  <td className="px-4 py-2.5 text-[var(--kante-ink-muted)]">{exp}</td>
                  <td className="px-4 py-2.5 text-[var(--kante-ink)]">{ws}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
