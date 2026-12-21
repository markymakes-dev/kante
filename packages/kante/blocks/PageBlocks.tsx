import type { ReactNode } from 'react';
import { useState } from 'react';
import { ArrowRight, Check, KeyRound, Lock, RefreshCw, ShieldAlert } from 'lucide-react';
import { cn } from '../utils';
import { KanteButton } from '../components/Primitives';
import { KanteStamp } from '../components/Stamp';
import { KantePinOtp } from '../components/PinOtp';
import { KanteToggle } from '../components/Toggle';
import { KanteStatCard } from '../charts/MicroCharts';

export function KanteAuthBlock({
  title = 'Sign in to LevelUpSIDS Crew',
  subtitle = 'Enter your 6-character SIDS Access Code.',
  badge = 'crew.levelupsids.bond',
  onSubmit,
  className,
}: {
  title?: string;
  subtitle?: string;
  badge?: string;
  onSubmit?: (code: string) => void;
  className?: string;
}) {
  const [code, setCode] = useState('');
  const [done, setDone] = useState(false);

  return (
    <div
      data-slot="kante-auth-block"
      className={cn(
        'mx-auto w-full max-w-[400px] overflow-hidden rounded-[12px] border-[1.5px] border-[var(--kante-border)] bg-[var(--kante-surface)] shadow-[var(--kante-shadow-lg)]',
        className,
      )}
    >
      <div className="h-1.5 w-full bg-[var(--kante-gold)]" />
      <div className="space-y-5 p-6 text-center">
        <div className="inline-flex items-center gap-1.5 rounded-[4px] border border-[var(--kante-divider)] bg-[var(--kante-surface-subtle)] px-2.5 py-1 font-mono text-[11px] font-bold text-[var(--kante-cobalt-text)]">
          <KeyRound size={12} aria-hidden="true" />
          {badge}
        </div>
        <div className="space-y-1">
          <h3 className="font-display text-[22px] font-bold tracking-[-0.02em] text-[var(--kante-ink)]">
            {title}
          </h3>
          <p className="text-[13px] text-[var(--kante-ink-muted)]">{subtitle}</p>
        </div>

        <div className="flex justify-center">
          <KantePinOtp
            id="kante-auth-block-code"
            label="Access code"
            length={6}
            mode="alphanumeric"
            value={code}
            onChange={(next) => {
              setCode(next);
              setDone(false);
            }}
          />
        </div>

        <KanteButton
          variant="gold"
          full
          disabled={code.length < 6}
          onClick={() => {
            setDone(true);
            onSubmit?.(code);
          }}
          rightIcon={<ArrowRight size={15} aria-hidden="true" />}
        >
          {done ? 'Access verified' : 'Continue'}
        </KanteButton>

        <p className="text-[12px] text-[var(--kante-ink-muted)]">
          <Lock size={11} className="mr-1 inline" aria-hidden="true" />
          Zero passwords stored · Single-session access code
        </p>
      </div>
    </div>
  );
}

export function KanteKpiBentoBlock({ className }: { className?: string }) {
  return (
    <div
      data-slot="kante-kpi-bento-block"
      className={cn('grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4', className)}
    >
      <KanteStatCard
        label="Total Collected"
        value="₱273,809"
        delta="+14.2%"
        deltaTone="up"
        hint="Of ₱1,040,410 net target"
        sparkline={[42, 58, 54, 71, 86, 94, 112]}
        sparklineTone="emerald"
      />
      <KanteStatCard
        label="Remaining Balance"
        value="₱766,601"
        delta="-6.4%"
        deltaTone="down"
        hint="Across 666 enrolled students"
        sparkline={[120, 112, 108, 96, 89, 82, 76]}
        sparklineTone="orange"
      />
      <KanteStatCard
        label="Active Events"
        value="4"
        delta="Live"
        deltaTone="flat"
        hint="₱85,000 declared budget"
        sparkline={[1, 2, 2, 3, 3, 4, 4]}
        sparklineTone="cobalt"
      />
      <KanteStatCard
        label="Clearance Rate"
        value="78.4%"
        delta="+8.1%"
        deltaTone="up"
        hint="522 / 666 students cleared"
        sparkline={[35, 44, 52, 60, 68, 72, 78]}
        sparklineTone="gold"
      />
    </div>
  );
}

export function KanteSettingsBlock({ className }: { className?: string }) {
  const [lockPeriod, setLockPeriod] = useState(false);
  const [autoBackup, setAutoBackup] = useState(true);
  const [strictOtp, setStrictOtp] = useState(true);
  const [saved, setSaved] = useState(false);

  return (
    <div
      data-slot="kante-settings-block"
      className={cn('kante-card-sm divide-y divide-[var(--kante-divider)] overflow-hidden', className)}
    >
      <div className="flex flex-wrap items-center justify-between gap-2 bg-[var(--kante-surface-subtle)] px-5 py-3.5">
        <div>
          <h3 className="font-display text-[15px] font-bold text-[var(--kante-ink)]">
            Workspace Governance
          </h3>
          <p className="text-[12px] text-[var(--kante-ink-muted)]">
            Configure clearance locks, receipts archival, and access code policy.
          </p>
        </div>
        <KanteStamp tone="emerald" showPip={false}>AY 2026-2027</KanteStamp>
      </div>
      <div className="space-y-1 p-5">
        <KanteToggle
          label="Lock academic period"
          description="Freeze ledger writes during final clearance signing."
          checked={lockPeriod}
          onCheckedChange={(v) => {
            setLockPeriod(v);
            setSaved(false);
          }}
        />
        <KanteToggle
          label="Archive receipts to Drive"
          description="Mirror committee receipt photos to the 5 TB backup vault."
          checked={autoBackup}
          onCheckedChange={(v) => {
            setAutoBackup(v);
            setSaved(false);
          }}
        />
        <KanteToggle
          label="Require 6-char access code"
          description="Enforce alphanumeric OTP lookup for Crew sign-in."
          checked={strictOtp}
          onCheckedChange={(v) => {
            setStrictOtp(v);
            setSaved(false);
          }}
        />
      </div>
      <div className="flex items-center justify-end gap-2 bg-[var(--kante-surface-subtle)] px-5 py-3">
        {saved ? <KanteStamp tone="emerald">Saved</KanteStamp> : null}
        <KanteButton variant="accent" size="sm" onClick={() => setSaved(true)}>
          Save preferences
        </KanteButton>
      </div>
    </div>
  );
}

export function KanteHeroBlock({
  onPrimary,
  className,
}: {
  onPrimary?: () => void;
  className?: string;
}) {
  return (
    <div
      data-slot="kante-hero-block"
      className={cn(
        'kante-card relative overflow-hidden p-6 sm:p-8',
        className,
      )}
    >
      <div className="max-w-xl space-y-4">
        <div className="flex flex-wrap gap-2">
          <KanteStamp variant="gold">Kante v2.0</KanteStamp>
          <KanteStamp tone="cobalt">55+ Primitives</KanteStamp>
        </div>
        <h2 className="font-display text-[28px] font-bold leading-[1.08] tracking-[-0.03em] sm:text-[38px] text-[var(--kante-ink)]">
          Swiss precision built for high-trust student systems.
        </h2>
        <p className="text-[14px] leading-relaxed text-[var(--kante-ink-muted)] sm:text-[15px]">
          Sharp 1.5px structural edges, damped springs, zero-bounce effects, OKLCH polarity,
          Recharts wrappers, and TanStack DataGrid — all copy-and-own.
        </p>
        <div className="flex flex-wrap gap-2.5 pt-1">
          <KanteButton variant="accent" onClick={onPrimary} rightIcon={<ArrowRight size={15} aria-hidden="true" />}>
            Get Started
          </KanteButton>
          <KanteButton variant="surface">Browse Tokens</KanteButton>
        </div>
      </div>
    </div>
  );
}

export function KantePricingBlock({ className }: { className?: string }) {
  const tiers = [
    {
      name: 'Starter',
      price: '0%',
      sub: 'Committee member base',
      perks: ['Access code sign-in', 'Event duty logging', 'Receipt photo upload'],
      featured: false,
    },
    {
      name: 'Champion',
      price: '100%',
      sub: 'Full SIDS fee waiver',
      perks: ['All Starter permissions', 'Priority clearance pass', 'ExCom audit visibility'],
      featured: true,
    },
    {
      name: 'Exempt',
      price: 'Waived',
      sub: 'Elected & appointed heads',
      perks: ['Zero assessed fees', 'Event budget declaration', 'Full Crew oversight'],
      featured: false,
    },
  ];

  return (
    <div data-slot="kante-pricing-block" className={cn('grid gap-4 md:grid-cols-3', className)}>
      {tiers.map((t) => (
        <div
          key={t.name}
          className={cn(
            'flex flex-col justify-between gap-4 rounded-[10px] border-[length:var(--kante-edge-width)] p-5',
            t.featured
              ? 'border-[var(--kante-border-emphasis)] bg-[color-mix(in_srgb,var(--kante-gold)_14%,var(--kante-surface))] shadow-[var(--kante-surface-shadow-md)]'
              : 'border-[var(--kante-border)] bg-[var(--kante-surface)] shadow-[var(--kante-surface-shadow-sm)]',
          )}
        >
          <div className="space-y-3">
            <div className="flex items-center justify-between gap-2">
              <h3 className="font-display text-[17px] font-bold text-[var(--kante-ink)]">{t.name}</h3>
              {t.featured ? <KanteStamp variant="gold" showPip={false}>Top Tier</KanteStamp> : null}
            </div>
            <div>
              <p className="font-display text-[32px] font-bold leading-none tabular-nums text-[var(--kante-ink)]">
                {t.price}
              </p>
              <p className="mt-1 text-[12px] text-[var(--kante-ink-muted)]">{t.sub}</p>
            </div>
            <ul className="m-0 list-none space-y-2 p-0 text-[12.5px] text-[var(--kante-ink)]">
              {t.perks.map((p) => (
                <li key={p} className="flex items-center gap-2">
                  <Check size={14} className="shrink-0 text-[var(--kante-emerald-text)]" aria-hidden="true" />
                  <span>{p}</span>
                </li>
              ))}
            </ul>
          </div>
          <KanteButton variant={t.featured ? 'gold' : 'surface'} full size="sm">
            Select {t.name}
          </KanteButton>
        </div>
      ))}
    </div>
  );
}

export function KanteErrorStateBlock({
  code = '503',
  title = 'Service temporarily unavailable',
  description = 'The clearance ledger is currently synchronizing. Retry in a moment or return to the overview.',
  onRetry,
  className,
}: {
  code?: string;
  title?: string;
  description?: string;
  onRetry?: () => void;
  className?: string;
}) {
  return (
    <div
      data-slot="kante-error-state-block"
      className={cn(
        'flex flex-col items-center rounded-[12px] border-[length:var(--kante-edge-width)] border-dashed border-[var(--kante-border)] bg-[var(--kante-surface)] px-6 py-10 text-center',
        className,
      )}
    >
      <span
        aria-hidden="true"
        className="kante-chamfer mb-4 inline-flex h-12 w-12 items-center justify-center border-[length:var(--kante-edge-width)] border-[color-mix(in_srgb,#9F1239_36%,transparent)] bg-[color-mix(in_srgb,#9F1239_14%,var(--kante-surface))] text-[var(--kante-crimson-text)]"
      >
        <ShieldAlert size={22} />
      </span>
      <KanteStamp tone="crimson" showPip={false} className="mb-2">
        ERROR {code}
      </KanteStamp>
      <h3 className="font-display text-[20px] font-bold tracking-[-0.02em] text-[var(--kante-ink)]">
        {title}
      </h3>
      <p className="mt-1.5 max-w-sm text-[13px] leading-relaxed text-[var(--kante-ink-muted)]">
        {description}
      </p>
      <div className="mt-5 flex flex-wrap justify-center gap-2">
        <KanteButton variant="accent" size="sm" leftIcon={<RefreshCw size={14} aria-hidden="true" />} onClick={onRetry}>
          Retry request
        </KanteButton>
        <KanteButton variant="surface" size="sm">
          Go to overview
        </KanteButton>
      </div>
    </div>
  );
}

export type KanteBlockSlotProps = { children?: ReactNode };
