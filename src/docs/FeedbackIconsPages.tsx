import { useState } from 'react';
import {
  KanteAlert,
  KanteBanner,
  KanteButton,
  KanteLoader,
  KanteProgress,
  KanteRadialProgress,
  KanteSkeleton,
  KanteStamp,
  KanteTopProgress,
  useKanteToast,
  type KanteLoaderVariant,
} from '../../packages/kante/components';
import { KANTE_ANIMATED_ICON_CATALOG } from '../../packages/kante/icons/AnimatedIcons';
import { CodeBlock, PropsTable, type PropRow } from './CodeBlock';

function DocShell({
  title,
  stamps,
  summary,
  preview,
  code,
  codeLabel,
  propsRows,
}: {
  title: string;
  stamps: Array<{ label: string; tone?: 'gold' | 'cobalt' | 'emerald' | 'orange' | 'crimson' | 'slate' }>;
  summary: string;
  preview: React.ReactNode;
  code: string;
  codeLabel: string;
  propsRows: PropRow[];
}) {
  return (
    <div className="space-y-8">
      <section className="space-y-3">
        <div className="flex flex-wrap items-center gap-2">
          <KanteStamp tone="gold">Feedback &amp; Motion</KanteStamp>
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
    </div>
  );
}

const LOADER_VARIANTS: KanteLoaderVariant[] = [
  'hex-pulse',
  'block-step',
  'equalizer',
  'dot-matrix',
  'chamfer-ring',
  'bars',
];

export function ProgressLoadersDoc() {
  const [val, setVal] = useState(64);
  const [topActive, setTopActive] = useState(false);

  return (
    <DocShell
      title="Progress & Kinetic Loaders"
      stamps={[{ label: '@base-ui/react/progress', tone: 'cobalt' }, { label: '6 Swiss Loaders', tone: 'emerald' }]}
      summary="Determinate, stepped, indeterminate, and radial progress meters paired with 6 pure-SVG/CSS kinetic Swiss loaders inspired by ldrs."
      preview={
        <div className="space-y-6">
          <div className="space-y-4">
            <KanteProgress value={val} label="Ledger sync" tone="accent" />
            <KanteProgress value={val} mode="stepped" steps={10} label="Clearance batches" tone="emerald" />
            <KanteProgress value={null} label="Reconciling receipts…" tone="cobalt" />
            <div className="flex flex-wrap gap-2">
              <KanteButton size="sm" variant="surface" onClick={() => setVal((v) => Math.max(0, v - 16))}>-16%</KanteButton>
              <KanteButton size="sm" variant="accent" onClick={() => setVal((v) => Math.min(100, v + 16))}>+16%</KanteButton>
              <KanteButton size="sm" variant="surface" onClick={() => setTopActive((a) => !a)}>
                {topActive ? 'Stop Top Bar' : 'Preview Top Bar'}
              </KanteButton>
            </div>
            <KanteTopProgress active={topActive} fixed={false} />
          </div>

          <div className="flex flex-wrap items-center gap-6 border-t border-[var(--kante-divider)] pt-5">
            <KanteRadialProgress value={val} label="Paid" tone="accent" />
            <KanteRadialProgress value={88} label="Cleared" tone="emerald" />
            <KanteRadialProgress value={42} label="Pending" tone="orange" />
          </div>

          <div className="grid grid-cols-2 gap-3 border-t border-[var(--kante-divider)] pt-5 sm:grid-cols-3">
            {LOADER_VARIANTS.map((variant) => (
              <div
                key={variant}
                className="flex flex-col items-center justify-center gap-3 rounded-[8px] border border-[var(--kante-divider)] bg-[var(--kante-surface-subtle)] p-4"
              >
                <KanteLoader variant={variant} size={32} />
                <span className="font-mono text-[11px] font-bold text-[var(--kante-ink-muted)]">
                  {variant}
                </span>
              </div>
            ))}
          </div>
        </div>
      }
      code={`<KanteProgress value={64} mode="stepped" steps={10} label="Clearance" />
<KanteRadialProgress value={88} label="Cleared" tone="emerald" />
<KanteLoader variant="hex-pulse" size={32} />`}
      codeLabel="ProgressLoadersDemo.tsx"
      propsRows={[
        { prop: 'value', type: 'number | null', description: 'Pass `null` for indeterminate sweeping bar.' },
        { prop: 'mode', type: "'default' | 'stepped'", defaultValue: "'default'", description: 'Discrete architectural segments.' },
        { prop: 'variant', type: 'KanteLoaderVariant', defaultValue: "'hex-pulse'", description: 'One of 6 Swiss geometric loaders.' },
        { prop: 'showTicks', type: 'boolean', defaultValue: 'true', description: 'Clock-style tick marks around RadialProgress.' },
      ]}
    />
  );
}

export function SkeletonBannerDoc() {
  const [bannerOpen, setBannerOpen] = useState(true);
  return (
    <DocShell
      title="Skeleton & Banner"
      stamps={[{ label: 'Zero Layout Shift', tone: 'gold' }, { label: 'v1.0', tone: 'emerald' }]}
      summary="Structured loading skeletons for lines, KPI cards, content cards, and tables alongside dismissible top-of-page system banners."
      preview={
        <div className="space-y-5">
          {bannerOpen ? (
            <KanteBanner
              tone="accent"
              onDismiss={() => setBannerOpen(false)}
              action={<KanteButton size="sm" variant="ink">Review</KanteButton>}
            >
              Clearance signing closes <strong>Dec 18, 2026</strong>. Verify pending committee receipts.
            </KanteBanner>
          ) : (
            <KanteButton size="sm" variant="surface" onClick={() => setBannerOpen(true)}>
              Restore Banner
            </KanteButton>
          )}
          <div className="grid gap-4 sm:grid-cols-2">
            <KanteSkeleton variant="kpi" />
            <KanteSkeleton variant="card" lines={3} />
          </div>
          <KanteSkeleton variant="table" lines={4} />
        </div>
      }
      code={`<KanteBanner tone="gold" onDismiss={dismiss}>Clearance closes Dec 18.</KanteBanner>
<KanteSkeleton variant="kpi" />
<KanteSkeleton variant="table" lines={4} />`}
      codeLabel="SkeletonBannerDemo.tsx"
      propsRows={[
        { prop: 'variant', type: "'line' | 'card' | 'kpi' | 'table'", defaultValue: "'card'", description: 'Matches final layout proportions.' },
        { prop: 'tone', type: "'gold' | 'cobalt' | 'emerald' | 'orange' | 'crimson'", description: 'Semantic Banner surface stripe.' },
        { prop: 'onDismiss', type: '() => void', description: 'Renders close button when supplied.' },
      ]}
    />
  );
}

export function AlertToastDoc() {
  const toast = useKanteToast();

  return (
    <DocShell
      title="Alert & Toast Queue"
      stamps={[{ label: '@base-ui/react/toast', tone: 'cobalt' }, { label: 'Undo + Promise', tone: 'emerald' }]}
      summary="Inline semantic Alert callouts paired with a stacked Base UI Toast queue supporting Undo actions and async promise transitions."
      preview={
        <div className="space-y-5">
          <div className="space-y-2.5">
            <KanteAlert tone="info" title="Info notice">All receipts synchronize to the audit log automatically.</KanteAlert>
            <KanteAlert tone="success" title="Cleared">Student #2026-0412 has settled all required balances.</KanteAlert>
            <KanteAlert tone="warning" title="Pending verification">3 Logistics receipts await Finance approval.</KanteAlert>
            <KanteAlert tone="danger" title="Action required">Duplicate official receipt number detected.</KanteAlert>
          </div>
          <div className="flex flex-wrap gap-2 border-t border-[var(--kante-divider)] pt-4">
            <KanteButton size="sm" variant="surface" onClick={() => toast.info('Sync started', { description: 'Pulling latest student ledger.' })}>
              Info Toast
            </KanteButton>
            <KanteButton
              size="sm"
              variant="gold"
              onClick={() =>
                toast.success('Payment recorded', {
                  description: '₱350.00 added to Intramural T-Shirt.',
                  action: { label: 'Undo', onClick: () => toast.info('Payment reverted') },
                })
              }
            >
              Success + Undo
            </KanteButton>
            <KanteButton
              size="sm"
              variant="surface"
              onClick={() => toast.warning('Slow connection', { description: 'Retrying request in 2s.' })}
            >
              Warning Toast
            </KanteButton>
            <KanteButton
              size="sm"
              variant="danger"
              onClick={() => toast.error('Upload failed', { description: 'File exceeds 10 MB limit.' })}
            >
              Error Toast
            </KanteButton>
          </div>
        </div>
      }
      code={`const toast = useKanteToast();
toast.success('Payment recorded', {
  description: '₱350.00 added.',
  action: { label: 'Undo', onClick: revert },
});`}
      codeLabel="AlertToastDemo.tsx"
      propsRows={[
        { prop: 'tone', type: "'info' | 'success' | 'warning' | 'danger'", defaultValue: "'info'", description: 'Left accent stripe and semantic icon.' },
        { prop: 'action', type: '{ label: string; onClick: () => void }', description: 'Optional Undo / retry button inside toast.' },
        { prop: 'promise', type: '(p, { loading, success, error }) => Promise', description: 'Tracks async workflow states automatically.' },
      ]}
    />
  );
}

export function AnimatedIconsDoc({ reducedMotion }: { reducedMotion: boolean }) {
  const [playAll, setPlayAll] = useState(false);

  return (
    <DocShell
      title="Animated Icons (16)"
      stamps={[{ label: 'Pure SVG + Motion', tone: 'gold' }, { label: '0 KB Lottie', tone: 'emerald' }]}
      summary="16 tactile interactive icons engineered on top of Motion springs. Hover any tile to trigger its micro-interaction, or toggle Preview All."
      preview={
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-mono text-[12px] text-[var(--kante-ink-muted)]">
              Hover any icon tile to animate · Respects global Reduced Motion
            </span>
            <KanteButton
              size="sm"
              variant={playAll ? 'accent' : 'surface'}
              onClick={() => setPlayAll((v) => !v)}
            >
              {playAll ? 'Stop All' : 'Trigger All'}
            </KanteButton>
          </div>
          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
            {KANTE_ANIMATED_ICON_CATALOG.map(({ name, label, Component: Icon }) => (
              <div
                key={name}
                className="group flex flex-col items-center gap-2 rounded-[8px] border border-[var(--kante-divider)] bg-[var(--kante-surface-subtle)] p-4 text-center transition-colors hover:border-[var(--kante-border)] hover:bg-[var(--kante-surface)]"
              >
                <Icon size={26} animate={playAll ? true : undefined} reducedMotionOverride={reducedMotion} />
                <span className="font-mono text-[11px] font-bold text-[var(--kante-ink)]">{label}</span>
              </div>
            ))}
          </div>
        </div>
      }
      code={`import { KanteIconBell, KanteIconCheck } from './packages/kante/icons/AnimatedIcons';

<KanteIconBell size={22} />
<KanteIconCheck size={20} animate={isSaved} />`}
      codeLabel="AnimatedIconsDemo.tsx"
      propsRows={[
        { prop: 'size', type: 'number', defaultValue: '20', description: 'Pixel width & height of the 24×24 viewBox SVG.' },
        { prop: 'animate', type: 'boolean', description: 'Controlled trigger; omit to trigger on pointer hover.' },
        { prop: 'reducedMotionOverride', type: 'boolean', description: 'Optional override for global reduced-motion preference.' },
      ]}
    />
  );
}
