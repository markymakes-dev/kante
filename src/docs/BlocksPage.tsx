import {
  KanteAuthBlock,
  KanteDashboardShowcaseBlock,
  KanteErrorStateBlock,
  KanteHeroBlock,
  KanteKpiBentoBlock,
  KantePricingBlock,
  KanteSettingsBlock,
} from '../../packages/kante';
import { KanteStamp } from '../../packages/kante/components';
import type { DocPageId } from './docsData';

export function BlocksPage({ onNavigate }: { onNavigate: (id: DocPageId) => void }) {
  const sections: Array<{
    title: string;
    tag: string;
    description: string;
    node: React.ReactNode;
  }> = [
    {
      title: 'KanteDashboardShowcaseBlock',
      tag: 'Workspace v2.0',
      description: 'Full Console operational dashboard shell with 2-row staff footer, KPIs, Recharts, Event Meter, and TanStack DataGrid.',
      node: <KanteDashboardShowcaseBlock />,
    },
    {
      title: 'KanteHeroBlock',
      tag: 'Landing',
      description: 'High-contrast Swiss hero banner with chamfered accents and dual CTA slot.',
      node: <KanteHeroBlock onPrimary={() => onNavigate('button')} />,
    },
    {
      title: 'KanteKpiBentoBlock',
      tag: 'Dashboard',
      description: '4-column responsive KPI grid with trend deltas and zero-dependency SVG sparklines.',
      node: <KanteKpiBentoBlock />,
    },
    {
      title: 'KanteAuthBlock',
      tag: 'Authentication',
      description: 'Access-code sign-in card unifying LevelUpSIDS Crew & Clearance entry flows.',
      node: <KanteAuthBlock />,
    },
    {
      title: 'KanteSettingsBlock',
      tag: 'Governance',
      description: 'Grouped preference toggles for clearance lock, backups, and OTP enforcement.',
      node: <KanteSettingsBlock />,
    },
    {
      title: 'KantePricingBlock',
      tag: 'Tiers',
      description: '3-tier committee discount & exemption comparison cards.',
      node: <KantePricingBlock />,
    },
    {
      title: 'KanteErrorStateBlock',
      tag: 'Recovery',
      description: 'Structured 503/404/Offline error block with chamfered icon and retry trigger.',
      node: <KanteErrorStateBlock />,
    },
  ];

  return (
    <div className="space-y-10">
      <section className="space-y-3">
        <div className="flex flex-wrap items-center gap-2">
          <KanteStamp tone="gold">Page Blocks</KanteStamp>
          <KanteStamp tone="emerald">7 Ready-to-Ship</KanteStamp>
        </div>
        <h1 className="font-display text-[30px] font-bold tracking-[-0.03em] sm:text-[38px]">
          Copy-and-Own Page Blocks
        </h1>
        <p className="max-w-2xl text-[14.5px] leading-relaxed text-[var(--kante-ink-muted)]">
          Full composite sections built strictly from Kante v2.0.0 primitives in{' '}
          <code>packages/kante/blocks/</code>.
        </p>
      </section>

      {sections.map((sec) => (
        <section key={sec.title} className="space-y-3">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <div>
              <h2 className="font-display text-[20px] font-bold tracking-[-0.02em]">{sec.title}</h2>
              <p className="text-[13px] text-[var(--kante-ink-muted)]">{sec.description}</p>
            </div>
            <KanteStamp tone="cobalt" showPip={false}>
              {sec.tag}
            </KanteStamp>
          </div>
          <div className="rounded-[12px] border border-dashed border-[var(--kante-divider)] bg-[var(--kante-surface-subtle)]/50 p-4 sm:p-6">
            {sec.node}
          </div>
        </section>
      ))}
    </div>
  );
}
