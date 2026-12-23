import { useMemo, useState } from 'react';
import {
  Award,
  Bell,
  CalendarCheck,
  CheckSquare,
  Flame,
  Landmark,
  QrCode,
  Receipt,
  Search,
  SlidersHorizontal,
  Sparkles,
  Users,
  Zap,
} from 'lucide-react';
import {
  KanteActionPill,
  KanteBentoTile,
  KanteCommitteeFundCard,
  KanteCustomizeModulesSheet,
  KanteDetachedDock,
  KanteDetachedTabDock,
  KanteDotHeatmap,
  KanteFloatingClaim,
  KanteFusionHeroCard,
  KanteFusionPodium,
  KanteGoalRingCard,
  KanteHexBoltMark,
  KanteHudDial,
  KanteHudMetricPill,
  KanteHudStatusGroup,
  KanteInkCard,
  KanteModuleEmptyState,
  KantePodium,
  KanteQuickJumpSheet,
  KanteQuickLauncher,
  KanteRankedList,
  KanteSpectrumBar,
  KanteSpotlightCard,
  KanteStamp,
  KanteUpcomingCard,
  type ClaimPromoState,
  type FusionDockTab,
  type FusionModuleConfig,
  type KanteLeaderboardEntry,
  type KanteSpectrumSegment,
} from '../../packages/kante/components';
import { CodeBlock } from './CodeBlock';

type LabKitId = 'fusion' | 'sids' | 'hud' | 'riso';
type LabViewMode = 'all' | LabKitId;
type LabScreen = 'home' | 'leaderboard' | 'empty';
type LabBoardScope = 'month' | 'semester' | 'committees';
type DockStyleMode = 'search' | 'tabs';
type FloatingClaimMode = 'floating' | 'collapsed' | 'claimed';

const CANONICAL_TRACK: KanteSpectrumSegment[] = [
  { id: 'starter', label: 'Starter', value: 20, color: '#CBD5E1', detail: '0% fee off · 0V' },
  { id: 'explorer', label: 'Explorer', value: 20, color: '#4FD3DC', detail: '20% fee off · 500V' },
  { id: 'builder', label: 'Builder', value: 20, color: '#F5C518', detail: '40% fee off · 1,000V' },
  { id: 'catalyst', label: 'Catalyst', value: 20, color: '#FF9A3C', detail: '60% fee off · 1,500V' },
  { id: 'pioneer', label: 'Pioneer', value: 20, color: '#7B95FF', detail: '80% fee off · 2,000V' },
  { id: 'champion', label: 'Champion', value: 20, color: '#3CCF8E', detail: '100% waived · 2,500V' },
];

const COMMITTEE_SPECTRUM: KanteSpectrumSegment[] = [
  { id: 'logistics', label: 'Logistics', value: 32, color: '#3CCF8E', detail: '4,820V · 14 members' },
  { id: 'tech', label: 'Technical Affairs', value: 28, color: '#7B95FF', detail: '4,210V · 12 members' },
  { id: 'socio', label: 'Socio-Cultural', value: 24, color: '#FF9A3C', detail: '3,640V · 15 members' },
  { id: 'finance', label: 'Finance & Docs', value: 19, color: '#F5C518', detail: '2,910V · 9 members' },
  { id: 'secretariat', label: 'Secretariat', value: 15, color: '#4FD3DC', detail: '2,280V · 8 members' },
];

const HEATMAP_LEVELS = [
  0, 1, 2, 0, 3, 4, 2, 1, 3, 4,
  1, 3, 4, 2, 1, 0, 3, 4, 2, 3,
  2, 4, 3, 1, 2, 3, 4, 2, 1, 2,
  0, 2, 3, 4, 3, 2, 1, 3, 4, 3,
  1, 2, 4, 3, 4, 2, 3, 4, 2, 4,
  2, 3, 1, 4, 2, 3, 4, 3, 4, 4,
  3, 4, 2, 3, 4, 4, 2, 4, 3, 4,
];

const MONTH_TOP3: [KanteLeaderboardEntry, KanteLeaderboardEntry, KanteLeaderboardEntry] = [
  { id: 'm1', name: 'Mikko Amolo', committee: 'Technical Affairs', committeeColor: '#7B95FF', points: 640 },
  { id: 'm2', name: 'Claire Reyes', committee: 'Logistics', committeeColor: '#3CCF8E', points: 590 },
  { id: 'm3', name: 'Paolo Santos', committee: 'Socio-Cultural', committeeColor: '#FF9A3C', points: 520 },
];

const MONTH_REST: KanteLeaderboardEntry[] = [
  { id: 'm4', name: 'Andrea Lim', committee: 'Logistics', committeeColor: '#3CCF8E', points: 485 },
  { id: 'm5', name: 'Jay Alfeche', committee: 'Finance & Docs', committeeColor: '#F5C518', points: 460 },
  { id: 'm6', name: 'Kim Mendoza', committee: 'Secretariat', committeeColor: '#4FD3DC', points: 410 },
];

const SEM_TOP3: [KanteLeaderboardEntry, KanteLeaderboardEntry, KanteLeaderboardEntry] = [
  { id: 's1', name: 'Claire Reyes', committee: 'Logistics', committeeColor: '#3CCF8E', points: 2540 },
  { id: 's2', name: 'Mikko Amolo', committee: 'Technical Affairs', committeeColor: '#7B95FF', points: 2380 },
  { id: 's3', name: 'Andrea Lim', committee: 'Logistics', committeeColor: '#3CCF8E', points: 2150 },
];

const SEM_REST: KanteLeaderboardEntry[] = [
  { id: 's4', name: 'Paolo Santos', committee: 'Socio-Cultural', committeeColor: '#FF9A3C', points: 1920 },
  { id: 's5', name: 'Kim Mendoza', committee: 'Secretariat', committeeColor: '#4FD3DC', points: 1760 },
  { id: 's6', name: 'Jay Alfeche', committee: 'Finance & Docs', committeeColor: '#F5C518', points: 1640 },
];

const COMMITTEE_RANKED: KanteLeaderboardEntry[] = [
  { id: 'c1', name: 'Logistics Committee', committee: '14 members · Co-op', committeeColor: '#3CCF8E', points: 4820 },
  { id: 'c2', name: 'Technical Affairs', committee: '12 members · Co-op', committeeColor: '#7B95FF', points: 4210 },
  { id: 'c3', name: 'Socio-Cultural', committee: '15 members · Co-op', committeeColor: '#FF9A3C', points: 3640 },
  { id: 'c4', name: 'Finance & Docs', committee: '9 members · Co-op', committeeColor: '#F5C518', points: 2910 },
  { id: 'c5', name: 'Secretariat', committee: '8 members · Co-op', committeeColor: '#4FD3DC', points: 2280 },
];

const DEFAULT_FUSION_MODULES: FusionModuleConfig[] = [
  { id: 'hero', label: 'Your Progress Hero', visible: true },
  { id: 'launcher', label: 'Quick Actions Strip', visible: true },
  { id: 'fund', label: 'Committee Fund & Receipts', visible: true },
  { id: 'events', label: 'Upcoming Events', visible: true },
  { id: 'activity', label: 'Activity & Tasks', visible: true },
];

const SNIPPET_FUSION = `import {
  KanteFusionHeroCard,
  KanteFusionPodium,
  KanteDetachedTabDock,
  KanteQuickJumpSheet,
  KanteCustomizeModulesSheet,
} from './packages/kante/components';

<KanteFusionHeroCard
  greeting="Good afternoon, Juan"
  committeeBadge="LOGISTICS · BUILDER"
  percent={58}
  voltsText="1,450V"
  targetText="of 2,500V · 40% fee off"
  tierCaption="1,050V to Champion"
  ghostText="40"
  trackSegments={CANONICAL_TRACK}
/>`;

const SNIPPET_DOCKS = `// Option 1: Devlets Command Dock (bottom thumb Search + Quick-Jump sheet)
<KanteDetachedDock variant="sids" activeSlot="home" pageCount={4} searchPlaceholder="Search & jump" onSearchClick={openSearch} />

// Option 2: Detached 4-Tab Pill + More Circle (Search moves to top header)
<KanteDetachedTabDock activeTab="home" onSelectTab={setTab} onMoreClick={openMore} hasUnread />`;

interface SparkPickerProps {
  variant: LabKitId;
  onPick: (award: number) => void;
  onClose: () => void;
}

function MiniSparkPicker({ variant, onPick, onClose }: SparkPickerProps) {
  const isRiso = variant === 'riso';
  const isDarkCard = variant === 'sids' || variant === 'fusion';
  const sparks = [
    { id: 1, reward: 15, label: 'Spark 1' },
    { id: 2, reward: 20, label: 'Spark 2' },
    { id: 3, reward: 10, label: 'Spark 3' },
  ];

  return (
    <div
      className={`kante-anim-pop absolute inset-x-3 bottom-[84px] z-30 p-3.5 ${
        isRiso
          ? 'rounded-[20px] border-[2px] border-[#121826] bg-[var(--kante-surface)] shadow-[5px_5px_0_#121826]'
          : isDarkCard
            ? 'kante-sids-navy rounded-[26px] shadow-[0_14px_32px_rgba(0,0,0,0.4)]'
            : 'kante-hud-obsidian rounded-[26px] shadow-[0_14px_32px_rgba(0,0,0,0.4)]'
      }`}
    >
      <div className="mb-2.5 flex items-center justify-between gap-2">
        <p className={`text-[12.5px] font-bold ${isRiso ? 'font-riso' : ''}`}>
          Pick today&apos;s Daily Spark
        </p>
        <button
          type="button"
          onClick={onClose}
          className="font-dm-mono text-[10px] underline opacity-75 cursor-pointer"
        >
          Close
        </button>
      </div>
      <div className="grid grid-cols-3 gap-2">
        {sparks.map((s) => (
          <button
            key={s.id}
            type="button"
            onClick={() => onPick(s.reward)}
            className={`flex flex-col items-center justify-center gap-1 py-3 text-center cursor-pointer transition-transform hover:scale-[1.03] active:scale-95 ${
              isRiso
                ? 'rounded-[14px] border-[2px] border-[#121826] bg-[#FFD23F] text-[#121826] shadow-[2px_2px_0_#121826]'
                : 'rounded-[18px] bg-[#F5C518] text-[#121826]'
            }`}
          >
            <Sparkles size={15} strokeWidth={2.4} aria-hidden="true" />
            <span className="font-dm-mono text-[10px] font-bold">{s.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

interface PhonePreviewProps {
  variant: LabKitId;
  screen: LabScreen;
  onChangeScreen: (next: LabScreen) => void;
  boardScope: LabBoardScope;
  onChangeBoardScope: (next: LabBoardScope) => void;
  dockStyle: DockStyleMode;
  floatingMode: FloatingClaimMode;
  volts: number;
  claimedToday: boolean;
  sparkAward: number | null;
  sparkOpen: boolean;
  onOpenSpark: () => void;
  onCloseSpark: () => void;
  onClaimSpark: (amount: number) => void;
  onDismissFloating: () => void;
  onExpandFloating: () => void;
  fusionModules: FusionModuleConfig[];
  onToggleFusionModule: (id: FusionModuleConfig['id']) => void;
  onMoveFusionModule: (id: FusionModuleConfig['id'], dir: -1 | 1) => void;
}

function CrewPhonePreview({
  variant,
  screen,
  onChangeScreen,
  boardScope,
  onChangeBoardScope,
  dockStyle,
  floatingMode,
  volts,
  claimedToday,
  sparkAward,
  sparkOpen,
  onOpenSpark,
  onCloseSpark,
  onClaimSpark,
  onDismissFloating,
  onExpandFloating,
  fusionModules,
  onToggleFusionModule,
  onMoveFusionModule,
}: PhonePreviewProps) {
  const [searchOpen, setSearchOpen] = useState(false);
  const [customizeOpen, setCustomizeOpen] = useState(false);

  const isFusion = variant === 'fusion';
  const isRiso = variant === 'riso';
  const isSids = variant === 'sids';
  const isBranded = isFusion || isSids;

  const floatingState: ClaimPromoState =
    claimedToday || floatingMode === 'claimed'
      ? 'claimed'
      : floatingMode === 'collapsed'
        ? 'collapsed'
        : 'unclaimed';

  const activeTop3 = boardScope === 'month' ? MONTH_TOP3 : SEM_TOP3;
  const activeRest = boardScope === 'month' ? MONTH_REST : SEM_REST;
  const pageIdx = screen === 'home' ? 0 : screen === 'empty' ? 1 : 3;
  const activeSlot: 'menu' | 'home' = screen === 'home' ? 'home' : 'menu';
  const activeTab: FusionDockTab =
    screen === 'home' ? 'home' : screen === 'empty' ? 'tasks' : 'standings';
  const pct = Math.min(100, Math.round((volts / 2500) * 100));

  const kitBadge = isFusion
    ? 'Kit D · 80/15/5'
    : isSids
      ? 'Kit C'
      : isRiso
        ? 'Kit B'
        : 'Kit A';
  const kitTitle = isFusion
    ? 'Kante Fusion (v3.2)'
    : isSids
      ? 'SIDS Modules'
      : isRiso
        ? 'Riso Print (free300)'
        : 'Hardware HUD (Devlets)';
  const kitMeta = isFusion
    ? 'HUD + Riso + SIDS'
    : isSids
      ? 'Navy + Gold + Doto'
      : isRiso
        ? 'Bricolage + DM Mono'
        : 'Doto + Inter';
  const canvasClass = isBranded
    ? 'kante-sids-canvas'
    : isRiso
      ? 'kante-riso-paper'
      : 'kante-dot-canvas';
  const podiumVariant: 'hud' | 'riso' = isRiso ? 'riso' : 'hud';
  const dockVariant: 'sids' | 'hud' | 'riso' = isBranded ? 'sids' : isRiso ? 'riso' : 'hud';

  const handleOpenSearch = () => {
    onCloseSpark();
    setCustomizeOpen(false);
    setSearchOpen(true);
  };

  const handleOpenCustomize = () => {
    onCloseSpark();
    setSearchOpen(false);
    setCustomizeOpen(true);
  };

  const renderFusionModule = (id: FusionModuleConfig['id']) => {
    if (id === 'hero') {
      return (
        <KanteFusionHeroCard
          key="hero"
          greeting="Good afternoon, Juan"
          committeeBadge="LOGISTICS · BUILDER"
          percent={pct}
          voltsText={`${volts.toLocaleString()}V`}
          targetText="of 2,500V · 40% fee off"
          tierCaption={
            claimedToday
              ? `Daily Spark +${sparkAward ?? 15}V claimed · ${2500 - volts}V left`
              : `${2500 - volts}V to Champion`
          }
          ghostText="40"
          trackSegments={CANONICAL_TRACK}
        />
      );
    }
    if (id === 'launcher') {
      return (
        <KanteQuickLauncher
          key="launcher"
          items={[
            { id: 'qr', label: 'Scan QR', icon: <QrCode size={17} strokeWidth={2.2} />, accent: '#F5C518' },
            { id: 'tasks', label: 'Tasks', icon: <CheckSquare size={17} strokeWidth={2.1} />, onClick: () => onChangeScreen('empty') },
            { id: 'podium', label: 'Leaderboard', icon: <Award size={17} strokeWidth={2.1} />, onClick: () => onChangeScreen('leaderboard') },
            { id: 'fund', label: 'Committee Fund', icon: <Landmark size={17} strokeWidth={2.1} /> },
            { id: 'alerts', label: 'Alerts', icon: <Bell size={17} strokeWidth={2.1} />, badge: true },
          ]}
        />
      );
    }
    if (id === 'fund') {
      return (
        <KanteCommitteeFundCard
          key="fund"
          committeeName="Logistics"
          bankLabel="LandBank •••4821"
          statusLabel="Active"
          transferredAmount={10000}
          expensesAmount={6200}
          recentExpenses={[
            {
              id: 'fe1',
              vendor: 'Tarpaulin printing',
              orNumber: '1042',
              uploadedBy: 'Juan',
              amount: 2400,
              verified: true,
            },
            {
              id: 'fe2',
              vendor: 'Stage clamps & tape',
              orNumber: '1089',
              uploadedBy: 'Claire',
              amount: 1150,
              verified: false,
            },
          ]}
        />
      );
    }
    if (id === 'events') {
      return (
        <KanteUpcomingCard
          key="events"
          title="Upcoming Events"
          icon={<CalendarCheck size={13} strokeWidth={2.2} />}
          events={[
            {
              id: 'ev1',
              countdown: 'LIVE',
              title: 'Intramurals Opening',
              detail: 'CHS Room · Login open now',
              isLive: true,
            },
            {
              id: 'ev2',
              countdown: '6d',
              title: 'T-Shirt Distribution',
              detail: 'Jan 4 · 8:00 AM – 4:00 PM',
            },
          ]}
        />
      );
    }
    return (
      <div key="activity" className="grid grid-cols-2 gap-2.5">
        <KanteDotHeatmap
          title="Activity"
          icon={<Flame size={13} strokeWidth={2.2} className="text-[#3CCF8E]" />}
          levels={HEATMAP_LEVELS.slice(0, 40)}
          columns={8}
          accent="emerald"
          footerLabel={claimedToday ? '43 sparks & tasks' : '42 sparks & tasks'}
        />
        <div className="flex flex-col gap-2.5">
          <KanteHudMetricPill
            tone="light"
            icon={<Award size={11} strokeWidth={2.4} />}
            label="Rank"
            value="#14"
            subtitle="45V to #13"
          />
          <KanteHudMetricPill
            tone="obsidian"
            icon={<Flame size={11} strokeWidth={2.4} className="text-[#F5C518]" />}
            label="Streak"
            value="7d"
            subtitle={claimedToday ? 'Done today' : 'Claim spark'}
          />
        </div>
      </div>
    );
  };

  return (
    <div className="mx-auto w-full max-w-[384px] min-w-0">
      {/* Frame Label */}
      <div className="mb-2.5 flex items-center justify-between gap-2 px-1">
        <div className="flex min-w-0 items-center gap-2">
          <KanteStamp variant={isBranded || isRiso ? 'gold' : 'ink'} showPip={false}>
            {kitBadge}
          </KanteStamp>
          <span className="truncate font-display text-[14px] font-bold">{kitTitle}</span>
        </div>
        <span className="hidden shrink-0 font-dm-mono text-[10px] text-[var(--kante-ink-muted)] sm:inline">
          {kitMeta}
        </span>
      </div>

      {/* Simulated Mobile Shell */}
      <div
        className={`relative flex min-h-[710px] flex-col justify-between overflow-hidden rounded-[32px] border-[2px] border-[var(--kante-border)] ${canvasClass}`}
      >
        {/* Top App Bar */}
        <div className="flex items-center justify-between gap-2 px-4 pb-2 pt-3.5">
          <div className="flex min-w-0 items-center gap-2">
            {isBranded ? (
              <KanteHexBoltMark size={26} />
            ) : (
              <span
                className={`inline-flex h-7 w-7 shrink-0 items-center justify-center font-dm-mono text-[11px] font-bold ${
                  isRiso
                    ? 'rounded-[8px] border-[2px] border-[#121826] bg-[#F5C518] text-[#121826] shadow-[2px_2px_0_#121826]'
                    : 'kante-hud-obsidian rounded-[9px]'
                }`}
              >
                S
              </span>
            )}
            <span
              className={`truncate text-[14.5px] tracking-[-0.025em] text-[var(--kante-ink)] ${
                isFusion || isRiso ? 'font-riso font-extrabold' : 'font-display font-bold'
              }`}
            >
              {isBranded ? 'LevelUpSIDS' : 'Crew'}
            </span>
            {isBranded ? (
              <span className="kante-sids-navy rounded-[4px] px-1.5 py-0.5 font-dm-mono text-[9px] font-medium uppercase tracking-[0.06em]">
                Crew
              </span>
            ) : null}
          </div>

          <div className="flex shrink-0 items-center gap-1.5">
            {isFusion && dockStyle === 'tabs' ? (
              <button
                type="button"
                onClick={handleOpenSearch}
                aria-label="Search tasks, crew, and receipts"
                className="kante-sids-light inline-flex h-8 w-8 items-center justify-center rounded-full cursor-pointer"
              >
                <Search size={14} aria-hidden="true" />
              </button>
            ) : null}
            {isFusion ? (
              <button
                type="button"
                onClick={handleOpenCustomize}
                aria-label="Customize Home modules"
                title="Customize Home modules"
                className="kante-sids-light inline-flex h-8 w-8 items-center justify-center rounded-full cursor-pointer"
              >
                <SlidersHorizontal size={14} aria-hidden="true" />
              </button>
            ) : (
              <span className="font-dm-mono text-[9.5px] font-medium uppercase tracking-[0.06em] text-[var(--kante-ink-muted)]">
                {screen === 'home'
                  ? 'LOGISTICS · 1 / 4'
                  : screen === 'empty'
                    ? 'TASKS · 2 / 4'
                    : 'STANDINGS · 4 / 4'}
              </span>
            )}
          </div>
        </div>

        {/* Main Scrollable Body */}
        <div
          className={`flex-1 space-y-3 px-3.5 pt-1 ${
            floatingState !== 'claimed' ? 'pb-[138px]' : 'pb-[90px]'
          }`}
        >
          {screen === 'empty' ? (
            <div className="kante-anim-rise">
              <KanteModuleEmptyState
                title="No tasks yet"
                description="Tasks assigned to you by your committee head show up here."
                ctaLabel="Back to Home"
                onCtaClick={() => onChangeScreen('home')}
              />
            </div>
          ) : screen === 'home' ? (
            isFusion ? (
              <div className="kante-anim-rise space-y-3">
                {fusionModules.filter((m) => m.visible).map((m) => renderFusionModule(m.id))}
                {fusionModules.every((m) => !m.visible) ? (
                  <KanteModuleEmptyState
                    title="All modules hidden"
                    description="Tap Customize above to turn your Crew modules back on."
                    ctaLabel="Customize Home"
                    onCtaClick={handleOpenCustomize}
                  />
                ) : null}
              </div>
            ) : isSids ? (
              <div className="kante-anim-rise space-y-3">
                <KanteQuickLauncher
                  items={[
                    { id: 'qr', label: 'Scan QR', icon: <QrCode size={17} strokeWidth={2.2} />, accent: '#F5C518' },
                    { id: 'tasks', label: 'Tasks', icon: <CheckSquare size={17} strokeWidth={2.1} />, onClick: () => onChangeScreen('empty') },
                    { id: 'podium', label: 'Leaderboard', icon: <Award size={17} strokeWidth={2.1} />, onClick: () => onChangeScreen('leaderboard') },
                    { id: 'fund', label: 'Committee Fund', icon: <Landmark size={17} strokeWidth={2.1} /> },
                    { id: 'alerts', label: 'Alerts', icon: <Bell size={17} strokeWidth={2.1} />, badge: true },
                  ]}
                />
                <KanteGoalRingCard
                  title="Your Progress"
                  icon={<Zap size={13} strokeWidth={2.4} />}
                  percent={pct}
                  currentText={`${volts.toLocaleString()}V`}
                  targetText="of 2,500V"
                  caption={`Builder · 40% fee off · ${2500 - volts}V to Champion`}
                />
                <KanteActionPill
                  claimed={claimedToday}
                  title={claimedToday ? 'Daily Spark claimed' : 'Daily Spark ready'}
                  subtitle={claimedToday ? 'Resets 12:00 AM PHT' : 'Pick 1 of 3 equal-odds sparks'}
                  rewardText={claimedToday ? `+${sparkAward ?? 15}V` : '+15V'}
                  onClick={claimedToday ? undefined : onOpenSpark}
                />
                <KanteCommitteeFundCard
                  committeeName="Logistics"
                  bankLabel="LandBank •••4821"
                  statusLabel="Active"
                  transferredAmount={10000}
                  expensesAmount={6200}
                  recentExpenses={[
                    { id: 'e1', vendor: 'Tarpaulin printing', orNumber: '1042', uploadedBy: 'Juan', amount: 2400, verified: true },
                    { id: 'e2', vendor: 'Stage clamps & tape', orNumber: '1089', uploadedBy: 'Claire', amount: 1150, verified: false },
                  ]}
                />
              </div>
            ) : isRiso ? (
              <div className="kante-anim-rise space-y-3.5">
                <KanteSpotlightCard
                  tone="gold"
                  eyebrow="Juan Dela Cruz · Logistics"
                  headline={
                    <>
                      <span>{volts.toLocaleString()}</span> Volts
                    </>
                  }
                  highlight="Builder 40%"
                  ghostText="40"
                  stickerText={claimedToday ? `+${sparkAward ?? 15}V OK` : 'Claim +15V'}
                  onStickerClick={claimedToday ? undefined : onOpenSpark}
                  footer={
                    <KanteSpectrumBar
                      segments={CANONICAL_TRACK}
                      leftCaption="STARTER → CHAMPION"
                      rightCaption={`${2500 - volts}V to 100%`}
                    />
                  }
                />
                <div className="grid grid-cols-2 gap-2.5">
                  <KanteBentoTile tone="emerald" indexLabel="01 · LIVE" icon={<CalendarCheck size={15} strokeWidth={2.3} />} title="Check-In" subtitle="Intramurals open" ghostText="01" />
                  <KanteBentoTile tone="cobalt" indexLabel="02 · 3 OPEN" icon={<CheckSquare size={15} strokeWidth={2.3} />} title="Tasks" subtitle="1 needs attention" ghostText="03" />
                  <KanteBentoTile tone="orange" indexLabel="03 · RANK" icon={<Award size={15} strokeWidth={2.3} />} title="Podium" subtitle="#14 · 45V gap" ghostText="14" onClick={() => onChangeScreen('leaderboard')} />
                  <KanteBentoTile tone="cyan" indexLabel="04 · FUND" icon={<Receipt size={15} strokeWidth={2.3} />} title="₱3,800 left" subtitle="LandBank •••4821" ghostText="₱" />
                </div>
                <KanteInkCard
                  tone="crimson"
                  indexLabel="DUE TODAY"
                  icon={<CheckSquare size={16} strokeWidth={2.2} />}
                  title="Venue banner inventory"
                  description="Count remaining tarpaulin clamps before opening ceremony."
                  categoryLabel="Logistics"
                  badgeText="+150V"
                />
              </div>
            ) : (
              <div className="kante-anim-rise space-y-3">
                <div className="grid grid-cols-4 gap-2 pt-0.5">
                  <KanteHudDial size={66} value={pct} tone="obsidian" accentColor="#F5C518" label="Volts" sublabel={`${pct}%`} icon={<Zap size={14} strokeWidth={2.4} />} />
                  <KanteHudDial size={66} value={100} tone="light" accentColor="#2563EB" label="Event" sublabel="Live" icon={<CalendarCheck size={14} strokeWidth={2.2} />} />
                  <KanteHudDial size={66} value={72} tone="obsidian" accentColor="#3CCF8E" label="Tasks" sublabel="72%" icon={<CheckSquare size={14} strokeWidth={2.2} />} />
                  <KanteHudDial size={66} value={64} tone="light" accentColor="#EA580C" label="Rank" sublabel="#14" icon={<Award size={14} strokeWidth={2.2} />} onClick={() => onChangeScreen('leaderboard')} />
                </div>
                <div className="grid grid-cols-2 gap-2.5">
                  <div className="flex flex-col gap-2.5">
                    <KanteHudMetricPill tone="light" icon={<Zap size={11} strokeWidth={2.6} />} label="Volts earned" value={volts.toLocaleString()} subtitle="Builder · 40% off" />
                    <KanteHudMetricPill tone="obsidian" icon={<Award size={11} strokeWidth={2.4} />} label="Monthly rank" value="#14" subtitle="45V to pass #13" />
                  </div>
                  <KanteDotHeatmap title="Activity" icon={<Flame size={13} strokeWidth={2.2} className="text-[#3CCF8E]" />} levels={HEATMAP_LEVELS} columns={10} accent="emerald" footerLabel="42 sparks & tasks" />
                </div>
                <KanteHudStatusGroup
                  title="Action queue"
                  icon={<CheckSquare size={13} strokeWidth={2.2} />}
                  badgeText="1 overdue"
                  badgeTone="alert"
                  items={[
                    { id: 't1', title: 'Event usher briefing', status: 'done', statusLabel: 'Done', meta: '+100V' },
                    { id: 't2', title: 'Tarpaulin receipt', status: 'active', statusLabel: 'Active', meta: '+150V' },
                    { id: 't3', title: 'Banner inventory', status: 'alert', statusLabel: 'Overdue', meta: '2h' },
                  ]}
                />
              </div>
            )
          ) : (
            /* ====================== LEADERBOARD SCREEN (ALL 4 KITS) ====================== */
            <div className="kante-anim-rise space-y-3">
              <div className="grid grid-cols-3 gap-1 rounded-full border border-[var(--kante-divider)] bg-[var(--kante-surface-subtle)] p-1">
                {(
                  [
                    { id: 'month', label: 'Month' },
                    { id: 'semester', label: 'Semester' },
                    { id: 'committees', label: 'Teams' },
                  ] as const
                ).map((tab) => {
                  const active = boardScope === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => onChangeBoardScope(tab.id)}
                      className={`rounded-full py-1.5 font-dm-mono text-[10.5px] font-medium transition-colors cursor-pointer ${
                        active
                          ? isRiso
                            ? 'border-[1.5px] border-[#121826] bg-[#FFD23F] font-bold text-[#121826]'
                            : isBranded
                              ? 'kante-sids-navy font-bold'
                              : 'bg-[#18181A] font-bold text-[#F4F4F5]'
                          : 'text-[var(--kante-ink-muted)] hover:text-[var(--kante-ink)]'
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>

              {boardScope === 'committees' ? (
                <div className="space-y-3">
                  <div
                    className={`p-3.5 ${
                      isRiso
                        ? 'rounded-[18px] border-[2px] border-[var(--kante-border)] bg-[var(--kante-surface)] shadow-[4px_4px_0_var(--kante-border)]'
                        : isBranded
                          ? 'kante-sids-navy kante-halftone-light rounded-[24px]'
                          : 'kante-hud-obsidian rounded-[24px]'
                    }`}
                  >
                    <div className="relative z-10 mb-2 flex items-center gap-2">
                      <Users size={14} aria-hidden="true" />
                      <span className={`text-[12.5px] font-bold ${isFusion || isRiso ? 'font-riso' : ''}`}>
                        Committee Co-op Share
                      </span>
                    </div>
                    <div className="relative z-10">
                      <KanteSpectrumBar
                        segments={COMMITTEE_SPECTRUM}
                        leftCaption="5 COMMITTEES · INCLUDES OFFICERS"
                        rightCaption="17,860V"
                      />
                    </div>
                  </div>

                  <KanteRankedList entries={COMMITTEE_RANKED} startRank={1} variant={podiumVariant} unit="V" />
                </div>
              ) : (
                <div className="space-y-3">
                  {isFusion ? (
                    <KanteFusionPodium topThree={activeTop3} unit="V" />
                  ) : (
                    <KantePodium topThree={activeTop3} variant={podiumVariant} unit="V" />
                  )}
                  <KanteRankedList
                    entries={activeRest}
                    startRank={4}
                    variant={podiumVariant}
                    unit="V"
                    stickySelfRank={{
                      rank: 14,
                      name: 'Juan Dela Cruz (You)',
                      points:
                        boardScope === 'month'
                          ? 320 + (claimedToday ? (sparkAward ?? 15) : 0)
                          : volts,
                      nudgeText: '45V to pass #13',
                    }}
                  />
                </div>
              )}
            </div>
          )}
        </div>

        {/* Interactive Overlays */}
        {sparkOpen ? (
          <MiniSparkPicker variant={variant} onPick={onClaimSpark} onClose={onCloseSpark} />
        ) : null}

        <KanteQuickJumpSheet
          open={searchOpen}
          onClose={() => setSearchOpen(false)}
          onJump={(target) => {
            if (target === 'spark') onOpenSpark();
            else if (target === 'customize') handleOpenCustomize();
            else onChangeScreen(target);
          }}
        />

        {isFusion ? (
          <KanteCustomizeModulesSheet
            open={customizeOpen}
            modules={fusionModules}
            onToggle={onToggleFusionModule}
            onMove={onMoveFusionModule}
            onClose={() => setCustomizeOpen(false)}
          />
        ) : null}

        {/* Floating Claim Volts Pill */}
        {floatingState !== 'claimed' && !searchOpen && !customizeOpen && !sparkOpen ? (
          <div className="pointer-events-none absolute inset-x-0 bottom-[90px] z-20 flex justify-end px-3.5">
            <div className="pointer-events-auto">
              <KanteFloatingClaim
                state={floatingState}
                variant={dockVariant}
                label="Claim Volts"
                rewardText="+15V"
                onClaim={onOpenSpark}
                onDismiss={onDismissFloating}
                onExpand={onExpandFloating}
              />
            </div>
          </div>
        ) : null}

        {/* Bottom Dock (Fusion switches between Devlets Bottom Search & Detached 4-Tab Pill!) */}
        <div
          className="absolute inset-x-0 bottom-0 z-20 px-3.5 pb-3 pt-2"
          style={{
            background: 'linear-gradient(to top, rgba(128,128,128,0.06), transparent)',
          }}
        >
          {isFusion && dockStyle === 'tabs' ? (
            <KanteDetachedTabDock
              activeTab={activeTab}
              onSelectTab={(t) =>
                onChangeScreen(t === 'home' ? 'home' : t === 'tasks' ? 'empty' : 'leaderboard')
              }
              onMoreClick={handleOpenCustomize}
              hasUnread={!claimedToday}
            />
          ) : (
            <KanteDetachedDock
              pageCount={4}
              activePageIndex={pageIdx}
              activeSlot={activeSlot}
              onSelectPage={(idx) =>
                onChangeScreen(idx === 0 ? 'home' : idx === 1 ? 'empty' : 'leaderboard')
              }
              searchPlaceholder="Search & jump"
              hasUnread={!claimedToday}
              onSearchClick={handleOpenSearch}
              onHomeClick={() => onChangeScreen('home')}
              onMenuClick={() => onChangeScreen(screen === 'home' ? 'leaderboard' : 'home')}
              variant={dockVariant}
            />
          )}
        </div>
      </div>
    </div>
  );
}

export function CrewShowcaseLabPage() {
  const [viewMode, setViewMode] = useState<LabViewMode>('fusion');
  const [mobileKit, setMobileKit] = useState<LabKitId>('fusion');
  const [screen, setScreen] = useState<LabScreen>('home');
  const [boardScope, setBoardScope] = useState<LabBoardScope>('month');
  const [dockStyle, setDockStyle] = useState<DockStyleMode>('search');
  const [floatingMode, setFloatingMode] = useState<FloatingClaimMode>('floating');
  const [volts, setVolts] = useState(1450);
  const [claimedToday, setClaimedToday] = useState(false);
  const [sparkAward, setSparkAward] = useState<number | null>(null);
  const [sparkOpen, setSparkOpen] = useState(false);
  const [fusionModules, setFusionModules] = useState<FusionModuleConfig[]>(DEFAULT_FUSION_MODULES);

  const handleToggleFusionModule = (id: FusionModuleConfig['id']) => {
    setFusionModules((prev) => prev.map((m) => (m.id === id ? { ...m, visible: !m.visible } : m)));
  };

  const handleMoveFusionModule = (id: FusionModuleConfig['id'], dir: -1 | 1) => {
    setFusionModules((prev) => {
      const idx = prev.findIndex((m) => m.id === id);
      const nextIdx = idx + dir;
      if (idx < 0 || nextIdx < 0 || nextIdx >= prev.length) return prev;
      const copy = [...prev];
      const [item] = copy.splice(idx, 1);
      copy.splice(nextIdx, 0, item);
      return copy;
    });
  };

  const handleSelectFloatingMode = (next: FloatingClaimMode) => {
    setFloatingMode(next);
    setSparkOpen(false);
    if (next === 'claimed') {
      setClaimedToday(true);
      setSparkAward((prev) => prev ?? 15);
    } else {
      setClaimedToday(false);
      setSparkAward(null);
      setVolts(1450);
    }
  };

  const handleClaimSpark = (amount: number) => {
    setVolts(1450 + amount);
    setSparkAward(amount);
    setClaimedToday(true);
    setSparkOpen(false);
    setFloatingMode('claimed');
  };

  const comparisonRows = useMemo(
    () => [
      {
        axis: 'Philosophy',
        fusion: '80% Devlets calm + 15% Riso warmth/halftone + 5% SIDS Hex Bolt & Gold.',
        sids: 'Clean SIDS-branded hardware modules without Riso halftone/spectrum.',
        hud: 'Pure Devlets neutral obsidian/white aesthetic.',
        riso: 'Full thick-border editorial print-shop cards.',
      },
      {
        axis: 'Typography',
        fusion: 'Bricolage 800 titles + Doto metrics + DM Mono tags.',
        sids: 'Space Grotesk + Doto + DM Mono.',
        hud: 'Inter + Doto + DM Mono.',
        riso: 'Bricolage 800 + DM Mono.',
      },
      {
        axis: 'Customizing',
        fusion: 'Interactive ↑/↓ + Show/Hide module sheet (zero touch-drag bugs).',
        sids: 'Static role-default order.',
        hud: 'Static role-default order.',
        riso: 'Static bento layout.',
      },
    ],
    [],
  );

  const sharedProps = {
    screen,
    onChangeScreen: setScreen,
    boardScope,
    onChangeBoardScope: setBoardScope,
    dockStyle,
    floatingMode,
    volts,
    claimedToday,
    sparkAward,
    sparkOpen,
    onOpenSpark: () => setSparkOpen(true),
    onCloseSpark: () => setSparkOpen(false),
    onClaimSpark: handleClaimSpark,
    onDismissFloating: () => setFloatingMode('claimed'),
    onExpandFloating: () => setFloatingMode('floating'),
    fusionModules,
    onToggleFusionModule: handleToggleFusionModule,
    onMoveFusionModule: handleMoveFusionModule,
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <section className="space-y-3">
        <div className="flex flex-wrap items-center gap-2">
          <KanteStamp variant="gold">v3.2.0 Fusion</KanteStamp>
          <KanteStamp tone="cobalt" showPip={false}>80 / 15 / 5 Blend</KanteStamp>
          <KanteStamp tone="emerald" showPip={false}>Dock Sandbox</KanteStamp>
        </div>
        <h1 className="font-riso text-[30px] font-extrabold leading-[1.04] tracking-[-0.035em] sm:text-[42px]">
          Kante Fusion &amp; Dock Deliberation
        </h1>
        <p className="max-w-3xl text-[14.5px] leading-relaxed text-[var(--kante-ink-muted)]">
          The <strong>80% Devlets / 15% Riso / 5% LevelUpSIDS</strong> blend. Test{' '}
          <strong>Bottom Search (with live Quick-Jump sheet)</strong> vs.{' '}
          <strong>4-Tab Pill + More Circle</strong> right on your phone, and tap the top sliders
          icon to reorder or hide Home modules.
        </p>
      </section>

      {/* Interactive Controls Bar */}
      <section className="kante-card-sm grid gap-3 p-4 sm:grid-cols-2 xl:grid-cols-4">
        <div className="space-y-1.5">
          <p className="font-dm-mono text-[10.5px] font-medium uppercase tracking-wider text-[var(--kante-ink-muted)]">
            1. Kit View
          </p>
          <div className="flex flex-wrap gap-1.5">
            <button
              type="button"
              onClick={() => setViewMode('all')}
              className={`hidden xl:inline-flex rounded-[8px] border-[1.5px] px-2.5 py-1.5 text-[11.5px] font-bold cursor-pointer ${
                viewMode === 'all'
                  ? 'border-[#121826] bg-[var(--kante-gold)] text-[#121826]'
                  : 'border-[var(--kante-border)] bg-[var(--kante-surface)] text-[var(--kante-ink)] hover:bg-[var(--kante-surface-subtle)]'
              }`}
            >
              All 4
            </button>
            {(
              [
                { id: 'fusion', label: 'Fusion' },
                { id: 'sids', label: 'SIDS' },
                { id: 'hud', label: 'HUD' },
                { id: 'riso', label: 'Riso' },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => {
                  setViewMode(opt.id);
                  setMobileKit(opt.id);
                }}
                className={`rounded-[8px] border-[1.5px] px-2.5 py-1.5 text-[11.5px] font-bold cursor-pointer ${
                  viewMode === opt.id || (viewMode !== 'all' && mobileKit === opt.id)
                    ? 'border-[#121826] bg-[var(--kante-gold)] text-[#121826]'
                    : 'border-[var(--kante-border)] bg-[var(--kante-surface)] text-[var(--kante-ink)] hover:bg-[var(--kante-surface-subtle)]'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-1.5">
          <p className="font-dm-mono text-[10.5px] font-medium uppercase tracking-wider text-[var(--kante-ink-muted)]">
            2. Screen
          </p>
          <div className="flex flex-wrap gap-1.5">
            {(
              [
                { id: 'home', label: 'Home' },
                { id: 'leaderboard', label: 'Leaderboard' },
                { id: 'empty', label: 'Empty' },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setScreen(opt.id)}
                className={`rounded-[8px] border-[1.5px] px-2.5 py-1.5 text-[11.5px] font-bold cursor-pointer ${
                  screen === opt.id
                    ? 'border-[#121826] bg-[var(--kante-ink)] text-[var(--kante-paper)]'
                    : 'border-[var(--kante-border)] bg-[var(--kante-surface)] text-[var(--kante-ink)] hover:bg-[var(--kante-surface-subtle)]'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-1.5">
          <p className="font-dm-mono text-[10.5px] font-medium uppercase tracking-wider text-[var(--kante-ink-muted)]">
            3. Bottom Dock Style
          </p>
          <div className="flex flex-wrap gap-1.5">
            {(
              [
                { id: 'search', label: 'Bottom Search' },
                { id: 'tabs', label: '4-Tab Pill' },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => {
                  setDockStyle(opt.id);
                  setViewMode('fusion');
                  setMobileKit('fusion');
                }}
                className={`rounded-[8px] border-[1.5px] px-2.5 py-1.5 text-[11.5px] font-bold cursor-pointer ${
                  dockStyle === opt.id
                    ? 'border-[#121826] bg-[#121826] text-[#F5C518]'
                    : 'border-[var(--kante-border)] bg-[var(--kante-surface)] text-[var(--kante-ink)] hover:bg-[var(--kante-surface-subtle)]'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-1.5">
          <p className="font-dm-mono text-[10.5px] font-medium uppercase tracking-wider text-[var(--kante-ink-muted)]">
            4. Claim Volts Pill
          </p>
          <div className="flex flex-wrap gap-1.5">
            {(
              [
                { id: 'floating', label: 'Floating' },
                { id: 'collapsed', label: 'Collapsed' },
                { id: 'claimed', label: 'Claimed' },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => handleSelectFloatingMode(opt.id)}
                className={`rounded-[8px] border-[1.5px] px-2.5 py-1.5 text-[11.5px] font-bold cursor-pointer ${
                  floatingMode === opt.id
                    ? 'border-[#121826] bg-[#F5C518] text-[#121826]'
                    : 'border-[var(--kante-border)] bg-[var(--kante-surface)] text-[var(--kante-ink)] hover:bg-[var(--kante-surface-subtle)]'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Phone Showcase Area */}
      <section className="space-y-4">
        <div className="xl:hidden">
          <CrewPhonePreview variant={mobileKit} {...sharedProps} />
        </div>

        <div
          className={`hidden xl:grid gap-6 ${
            viewMode === 'all' ? 'xl:grid-cols-2' : 'grid-cols-1'
          }`}
        >
          {viewMode === 'all' || viewMode === 'fusion' ? (
            <CrewPhonePreview variant="fusion" {...sharedProps} />
          ) : null}
          {viewMode === 'all' || viewMode === 'sids' ? (
            <CrewPhonePreview variant="sids" {...sharedProps} />
          ) : null}
          {viewMode === 'all' || viewMode === 'hud' ? (
            <CrewPhonePreview variant="hud" {...sharedProps} />
          ) : null}
          {viewMode === 'all' || viewMode === 'riso' ? (
            <CrewPhonePreview variant="riso" {...sharedProps} />
          ) : null}
        </div>
      </section>

      {/* Bottom Search vs 4-Tab Pill Tradeoff Note */}
      <section className="grid gap-3 md:grid-cols-2">
        <div className="kante-card-sm space-y-1.5 p-4">
          <div className="flex items-center gap-2">
            <KanteStamp variant="ink" showPip={false}>Option 1</KanteStamp>
            <h2 className="font-riso text-[15px] font-extrabold">Bottom Search (Devlets)</h2>
          </div>
          <p className="text-[13px] leading-relaxed text-[var(--kante-ink-muted)]">
            Unique, signature thumb-zone feel! Turning Search into a{' '}
            <strong>Quick-Jump Command Sheet</strong> (Scan QR, Fund, Leaderboard, Tasks,
            Members) makes it genuinely useful for Crew officers and 70+ members — though
            regular tab switches take 1 extra swipe or tap.
          </p>
        </div>
        <div className="kante-card-sm space-y-1.5 p-4">
          <div className="flex items-center gap-2">
            <KanteStamp variant="gold" showPip={false}>Option 2</KanteStamp>
            <h2 className="font-riso text-[15px] font-extrabold">4-Tab Pill + More Circle</h2>
          </div>
          <p className="text-[13px] leading-relaxed text-[var(--kante-ink-muted)]">
            Keeps the exact detached floating silhouette while putting{' '}
            <strong>Home, Tasks, Attend, and Rank</strong> 1 tap under your thumb. Search sits
            cleanly in the top header as a circular icon.
          </p>
        </div>
      </section>

      {/* Comparison Matrix */}
      <section className="space-y-3">
        <h2 className="font-display text-[20px] font-bold">4-Version Comparison</h2>
        <div className="overflow-x-auto rounded-[10px] border-[1.5px] border-[var(--kante-border)] bg-[var(--kante-surface)]">
          <table className="w-full min-w-[720px] border-collapse text-left text-[13px]">
            <thead>
              <tr className="border-b border-[var(--kante-divider)] bg-[var(--kante-surface-subtle)] font-dm-mono text-[10.5px] uppercase tracking-wider text-[var(--kante-ink-muted)]">
                <th className="px-4 py-2.5">Criterion</th>
                <th className="px-4 py-2.5">Kit D · Fusion (v3.2)</th>
                <th className="px-4 py-2.5">Kit C · SIDS Modules</th>
                <th className="px-4 py-2.5">Kit A · HUD</th>
                <th className="px-4 py-2.5">Kit B · Riso</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--kante-divider)]">
              {comparisonRows.map((row) => (
                <tr key={row.axis}>
                  <td className="px-4 py-3 font-bold">{row.axis}</td>
                  <td className="px-4 py-3 font-medium text-[var(--kante-ink)]">{row.fusion}</td>
                  <td className="px-4 py-3 text-[var(--kante-ink-muted)]">{row.sids}</td>
                  <td className="px-4 py-3 text-[var(--kante-ink-muted)]">{row.hud}</td>
                  <td className="px-4 py-3 text-[var(--kante-ink-muted)]">{row.riso}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Code Snippets */}
      <section className="grid gap-4 lg:grid-cols-2">
        <div className="space-y-2">
          <h3 className="font-display text-[16px] font-bold">Kante Fusion (v3.2.0)</h3>
          <CodeBlock code={SNIPPET_FUSION} label="KanteFusion.tsx" language="tsx" />
        </div>
        <div className="space-y-2">
          <h3 className="font-display text-[16px] font-bold">Both Dock Variants</h3>
          <CodeBlock code={SNIPPET_DOCKS} label="Dock Comparison" language="tsx" />
        </div>
      </section>
    </div>
  );
}
