import { useCallback, useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ExternalLink,
  Menu,
  Moon,
  Search,
  Sparkles,
  Sun,
} from 'lucide-react';
import { KanteSheet, KanteStamp, KanteToastProvider } from '../packages/kante/components';
import {
  ACCENT_PRESETS,
  CANVAS_PRESETS,
  DOC_PAGES,
  DOC_SECTIONS,
  normalizeDocPageId,
  type DocPageId,
  type KanteAccent,
  type KanteCanvasMaterial,
  type KanteSurfaceMode,
} from './docs/docsData';
import { CommandSearch } from './docs/CommandSearch';
import { ColorsPage, MotionPage, OverviewPage, TypographyPage } from './docs/FoundationsPages';
import { CrewShowcaseLabPage } from './docs/CrewShowcaseLabPage';
import { WorkspaceLabPage } from './docs/WorkspaceLabPage';
import { renderComponentDoc } from './docs/ComponentsPages';
import { BlocksPage } from './docs/BlocksPage';
import { TokensReferencePage } from './docs/TokensReferencePage';

function readInitialPage(): DocPageId {
  const param = new URLSearchParams(window.location.search).get('page');
  return normalizeDocPageId(param);
}

function readStoredPref<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (raw === null) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function SidebarNav({
  activePage,
  onSelect,
}: {
  activePage: DocPageId;
  onSelect: (id: DocPageId) => void;
}) {
  return (
    <nav aria-label="Documentation sections" className="space-y-6">
      {DOC_SECTIONS.map((section) => {
        const entries = DOC_PAGES.filter((p) => p.section === section);
        return (
          <div key={section} className="space-y-1.5">
            <p className="px-2.5 font-mono text-[10.5px] font-bold uppercase tracking-wider text-[var(--kante-ink-muted)]">
              {section}
            </p>
            <ul className="m-0 list-none space-y-0.5 p-0">
              {entries.map((entry) => {
                const active = activePage === entry.id;
                return (
                  <li key={entry.id}>
                    <button
                      type="button"
                      aria-current={active ? 'page' : undefined}
                      onClick={() => onSelect(entry.id)}
                      className={`flex min-h-[44px] w-full items-center justify-between gap-2 rounded-[8px] px-2.5 py-2 text-left text-[13px] font-semibold transition-colors cursor-pointer lg:min-h-[36px] lg:py-1.5 ${
                        active
                          ? 'border-[1.5px] border-[#121826] bg-[var(--kante-accent)] font-bold text-[var(--kante-accent-fg)] shadow-[2px_2px_0_var(--kante-shadow)]'
                          : 'border border-transparent text-[var(--kante-ink-muted)] hover:bg-[var(--kante-surface-subtle)] hover:text-[var(--kante-ink)]'
                      }`}
                    >
                      <span className="truncate">{entry.title}</span>
                      {entry.badge ? (
                        <span
                          className={`shrink-0 rounded-[4px] border px-1.5 py-0.5 font-mono text-[9.5px] font-bold leading-none ${
                            active
                              ? 'border-[#121826]/40 bg-white/80 text-[#121826]'
                              : 'border-[var(--kante-divider)] bg-[var(--kante-surface)] text-[var(--kante-ink-muted)]'
                          }`}
                        >
                          {entry.badge}
                        </span>
                      ) : null}
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        );
      })}
    </nav>
  );
}

export default function App() {
  const [page, setPage] = useState<DocPageId>(readInitialPage);
  const [dark, setDark] = useState<boolean>(() => readStoredPref('kante:dark', false));
  const [accent, setAccent] = useState<KanteAccent>(() => readStoredPref<KanteAccent>('kante:accent', 'gold'));
  const [surfaceMode, setSurfaceMode] = useState<KanteSurfaceMode>(() =>
    readStoredPref<KanteSurfaceMode>('kante:surface', 'expressive'),
  );
  const [canvas, setCanvas] = useState<KanteCanvasMaterial>(() =>
    readStoredPref<KanteCanvasMaterial>('kante:canvas', 'paper'),
  );
  const [reducedMotion, setReducedMotion] = useState<boolean>(() => readStoredPref('kante:reduced', false));
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  const navigate = useCallback((nextPage: DocPageId) => {
    setPage(nextPage);
    setMobileMenuOpen(false);
    const url = new URL(window.location.href);
    if (nextPage === 'overview') {
      url.searchParams.delete('page');
    } else {
      url.searchParams.set('page', nextPage);
    }
    window.history.pushState({}, '', url.toString());
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  useEffect(() => {
    const onPopState = () => setPage(readInitialPage());
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((v) => !v);
        return;
      }
      if (e.key !== '/' || e.ctrlKey || e.metaKey || e.altKey) return;
      const target = e.target as HTMLElement | null;
      const tag = target?.tagName.toLowerCase();
      if (tag === 'input' || tag === 'textarea' || tag === 'select' || target?.isContentEditable) {
        return;
      }
      e.preventDefault();
      setSearchOpen(true);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const activeCanvasMeta = CANVAS_PRESETS.find((c) => c.id === canvas) ?? CANVAS_PRESETS[0];

  useEffect(() => {
    document.documentElement.dataset.theme = dark ? 'dark' : 'light';
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', dark ? '#0E1117' : activeCanvasMeta.hex);
    try {
      window.localStorage.setItem('kante:dark', JSON.stringify(dark));
    } catch {
      // Storage blocked
    }
  }, [dark, activeCanvasMeta.hex]);

  useEffect(() => {
    document.documentElement.dataset.surface = surfaceMode;
    try {
      window.localStorage.setItem('kante:surface', JSON.stringify(surfaceMode));
    } catch {
      // Storage blocked
    }
  }, [surfaceMode]);

  useEffect(() => {
    document.documentElement.dataset.canvas = canvas;
    try {
      window.localStorage.setItem('kante:canvas', JSON.stringify(canvas));
    } catch {
      // Storage blocked
    }
  }, [canvas]);

  useEffect(() => {
    document.documentElement.dataset.accent = accent;
    try {
      window.localStorage.setItem('kante:accent', JSON.stringify(accent));
    } catch {
      // Storage blocked
    }
  }, [accent]);

  useEffect(() => {
    document.documentElement.dataset.motion = reducedMotion ? 'reduce' : 'expressive';
    try {
      window.localStorage.setItem('kante:reduced', JSON.stringify(reducedMotion));
    } catch {
      // Storage blocked
    }
  }, [reducedMotion]);

  const currentIdx = DOC_PAGES.findIndex((p) => p.id === page);
  const prevPage = currentIdx > 0 ? DOC_PAGES[currentIdx - 1] : null;
  const nextPage = currentIdx >= 0 && currentIdx < DOC_PAGES.length - 1 ? DOC_PAGES[currentIdx + 1] : null;

  const cycleAccent = () => {
    const idx = ACCENT_PRESETS.findIndex((p) => p.id === accent);
    const next = ACCENT_PRESETS[(idx + 1) % ACCENT_PRESETS.length];
    setAccent(next.id);
  };

  const cycleCanvas = () => {
    const idx = CANVAS_PRESETS.findIndex((p) => p.id === canvas);
    const next = CANVAS_PRESETS[(idx + 1) % CANVAS_PRESETS.length];
    setCanvas(next.id);
    if (dark) setDark(false);
  };

  const activeAccentMeta = ACCENT_PRESETS.find((p) => p.id === accent) ?? ACCENT_PRESETS[0];

  const pageBody =
    page === 'overview' ? (
      <OverviewPage onNavigate={navigate} />
    ) : page === 'crew-lab' ? (
      <CrewShowcaseLabPage />
    ) : page === 'workspace-lab' ? (
      <WorkspaceLabPage
        surfaceMode={surfaceMode}
        onSurfaceModeChange={setSurfaceMode}
        canvas={canvas}
        onCanvasChange={setCanvas}
        dark={dark}
        onDarkChange={setDark}
      />
    ) : page === 'colors' ? (
      <ColorsPage
        dark={dark}
        accent={accent}
        onAccentChange={setAccent}
        canvas={canvas}
        onCanvasChange={(next) => {
          setCanvas(next);
          if (dark) setDark(false);
        }}
      />
    ) : page === 'typography' ? (
      <TypographyPage />
    ) : page === 'motion' ? (
      <MotionPage reducedMotion={reducedMotion} />
    ) : page === 'blocks' ? (
      <BlocksPage onNavigate={navigate} />
    ) : page === 'tokens' ? (
      <TokensReferencePage />
    ) : (
      renderComponentDoc(page, reducedMotion)
    );

  const isWidePage = page === 'crew-lab' || page === 'workspace-lab' || page === 'blocks';

  return (
    <KanteToastProvider>
    <div className="min-h-screen overflow-x-clip bg-[var(--kante-paper)] text-[var(--kante-ink)] transition-colors duration-200">
      {/* Top Utility Bar */}
      <header className="sticky top-0 z-30 border-b-[length:var(--kante-edge-width)] border-[var(--kante-border)] bg-[var(--kante-paper)]/95 backdrop-blur-md">
        <div className="mx-auto flex h-[60px] max-w-[1460px] items-center justify-between gap-2 px-3 sm:px-6">
          <div className="flex min-w-0 items-center gap-2">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open documentation menu"
              className="inline-flex h-[44px] w-[44px] shrink-0 items-center justify-center rounded-[8px] border-[length:var(--kante-edge-width)] border-[var(--kante-border)] bg-[var(--kante-surface)] text-[var(--kante-ink)] cursor-pointer lg:hidden"
            >
              <Menu size={18} aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => navigate('overview')}
              className="flex min-w-0 items-center gap-2 text-left cursor-pointer"
            >
              <span
                aria-hidden="true"
                className="kante-chamfer inline-flex h-8 w-8 shrink-0 items-center justify-center border-[1.5px] border-[#121826] bg-[var(--kante-gold)] font-mono text-[13px] font-bold text-[#121826]"
              >
                K
              </span>
              <span className="truncate font-display text-[17px] font-bold tracking-[-0.025em] sm:text-[18px]">
                Kante
              </span>
              <KanteStamp variant="ink" showPip={false} className="hidden sm:inline-flex">
                v3.2.0
              </KanteStamp>
            </button>
          </div>

          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Search docs"
              className="inline-flex h-[40px] items-center gap-2 rounded-[8px] border-[length:var(--kante-edge-width)] border-[var(--kante-border)] bg-[var(--kante-surface)] px-2.5 text-[12.5px] font-semibold text-[var(--kante-ink-muted)] hover:bg-[var(--kante-surface-subtle)] hover:text-[var(--kante-ink)] cursor-pointer sm:h-[36px] sm:px-3"
            >
              <Search size={14} aria-hidden="true" />
              <span className="hidden md:inline">Search</span>
              <kbd className="hidden rounded-[4px] border border-[var(--kante-divider)] bg-[var(--kante-surface-subtle)] px-1.5 py-0.5 font-mono text-[10px] font-bold md:inline">
                ⌘K
              </kbd>
            </button>

            <button
              type="button"
              onClick={() => setSurfaceMode((m) => (m === 'expressive' ? 'workspace' : 'expressive'))}
              aria-pressed={surfaceMode === 'workspace'}
              title={`Surface mode: ${surfaceMode} (click to switch)`}
              aria-label={`Switch surface mode, current ${surfaceMode}`}
              className="hidden h-[36px] items-center gap-1.5 rounded-[8px] border-[length:var(--kante-edge-width)] border-[var(--kante-border)] bg-[var(--kante-surface)] px-2.5 font-mono text-[11px] font-bold text-[var(--kante-ink)] hover:bg-[var(--kante-surface-subtle)] cursor-pointer md:inline-flex"
            >
              <span
                aria-hidden="true"
                className={`h-2 w-2 rounded-[2px] ${
                  surfaceMode === 'workspace' ? 'bg-[#047857]' : 'bg-[#F5C518] border border-[#121826]/60'
                }`}
              />
              <span>{surfaceMode === 'workspace' ? 'Workspace' : 'Expressive'}</span>
            </button>

            <button
              type="button"
              onClick={cycleCanvas}
              title={`Light canvas: ${activeCanvasMeta.label} (${activeCanvasMeta.hex})`}
              aria-label={`Cycle light canvas material, current ${activeCanvasMeta.label}`}
              className="hidden h-[36px] items-center gap-1.5 rounded-[8px] border-[length:var(--kante-edge-width)] border-[var(--kante-border)] bg-[var(--kante-surface)] px-2.5 font-mono text-[11px] font-bold text-[var(--kante-ink)] hover:bg-[var(--kante-surface-subtle)] cursor-pointer lg:inline-flex"
            >
              <span
                aria-hidden="true"
                className="h-3.5 w-3.5 rounded-[3px] border"
                style={{
                  backgroundColor: activeCanvasMeta.hex,
                  borderColor: activeCanvasMeta.borderHex,
                }}
              />
              <span className="hidden xl:inline">{activeCanvasMeta.shortLabel}</span>
            </button>

            <button
              type="button"
              onClick={cycleAccent}
              title={`Switch accent (current: ${activeAccentMeta.label})`}
              aria-label={`Cycle accent color, current ${activeAccentMeta.label}`}
              className="inline-flex h-[40px] items-center gap-1.5 rounded-[8px] border-[length:var(--kante-edge-width)] border-[var(--kante-border)] bg-[var(--kante-surface)] px-2.5 font-mono text-[11px] font-bold text-[var(--kante-ink)] hover:bg-[var(--kante-surface-subtle)] cursor-pointer sm:h-[36px]"
            >
              <span
                aria-hidden="true"
                className="h-3.5 w-3.5 rounded-[3px] border border-[#121826]/60"
                style={{ backgroundColor: activeAccentMeta.hex }}
              />
              <span className="hidden 2xl:inline">{activeAccentMeta.label}</span>
            </button>

            <button
              type="button"
              onClick={() => setDark((v) => !v)}
              aria-label={dark ? 'Switch to Light Mode' : 'Switch to Matte Slate PCB Dark Mode'}
              className="kante-btn kante-btn-accent h-[40px] px-2.5 py-0 text-[12px] sm:h-[36px] sm:px-3"
            >
              {dark ? <Sun size={14} aria-hidden="true" /> : <Moon size={14} aria-hidden="true" />}
              <span className="hidden sm:inline">{dark ? 'Light' : 'PCB Dark'}</span>
            </button>

            <a
              href="https://github.com/markymakes-dev/kante"
              target="_blank"
              rel="noreferrer"
              aria-label="Kante GitHub repository"
              className="hidden h-[36px] items-center gap-1 rounded-[8px] border-[length:var(--kante-edge-width)] border-[var(--kante-border)] bg-[var(--kante-surface)] px-2.5 font-mono text-[11px] font-bold text-[var(--kante-ink)] hover:bg-[var(--kante-surface-subtle)] sm:inline-flex"
            >
              <span>GitHub</span>
              <ExternalLink size={12} aria-hidden="true" />
            </a>
          </div>
        </div>
      </header>

      {/* Main Layout */}
      <div className="mx-auto flex w-full max-w-[1460px] gap-8 px-4 sm:px-6">
        <aside className="hidden w-[248px] shrink-0 border-r border-[var(--kante-divider)] py-6 pr-5 lg:sticky lg:top-[60px] lg:block lg:h-[calc(100vh-60px)] lg:overflow-y-auto kante-scrollbar">
          <SidebarNav activePage={page} onSelect={navigate} />
        </aside>

        <main className="min-w-0 flex-1 py-8 sm:py-10 lg:py-12">
          <div className={`mx-auto min-w-0 ${isWidePage ? 'max-w-[1160px]' : 'max-w-[860px]'}`}>
            {pageBody}

            {/* Previous / Next Footer */}
            <footer className="mt-14 flex flex-wrap items-center justify-between gap-3 border-t-[length:var(--kante-edge-width)] border-[var(--kante-border)] pt-6">
              {prevPage ? (
                <button
                  type="button"
                  onClick={() => navigate(prevPage.id)}
                  className="kante-btn kante-btn-surface min-h-[44px] px-3.5 text-[12.5px]"
                >
                  <ArrowLeft size={14} aria-hidden="true" />
                  <span>{prevPage.title}</span>
                </button>
              ) : (
                <span />
              )}

              {nextPage ? (
                <button
                  type="button"
                  onClick={() => navigate(nextPage.id)}
                  className="kante-btn kante-btn-surface min-h-[44px] px-3.5 text-[12.5px]"
                >
                  <span>{nextPage.title}</span>
                  <ArrowRight size={14} aria-hidden="true" />
                </button>
              ) : null}
            </footer>
          </div>
        </main>
      </div>

      {/* Mobile Docs Drawer */}
      <KanteSheet
        open={mobileMenuOpen}
        onOpenChange={setMobileMenuOpen}
        title="Kante v2.0.0"
        description="Catalog & Material Lab"
      >
        <div className="space-y-4">
          {/* Mobile Surface Mode + Canvas Controls */}
          <div className="space-y-2.5 rounded-[10px] border border-[var(--kante-divider)] bg-[var(--kante-surface-subtle)] p-3">
            <div className="grid grid-cols-2 gap-1.5">
              {(['expressive', 'workspace'] as const).map((mode) => (
                <button
                  key={mode}
                  type="button"
                  onClick={() => setSurfaceMode(mode)}
                  className={`min-h-[38px] rounded-[6px] border font-mono text-[11px] font-bold capitalize cursor-pointer ${
                    surfaceMode === mode
                      ? 'border-[#121826]/70 bg-[var(--kante-accent)] text-[var(--kante-accent-fg)]'
                      : 'border-[var(--kante-divider)] bg-[var(--kante-surface)] text-[var(--kante-ink-muted)]'
                  }`}
                >
                  {mode}
                </button>
              ))}
            </div>
            <div className="grid grid-cols-4 gap-1.5">
              {CANVAS_PRESETS.map((preset) => {
                const active = !dark && canvas === preset.id;
                return (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => {
                      setCanvas(preset.id);
                      if (dark) setDark(false);
                    }}
                    className={`flex min-h-[36px] flex-col items-center justify-center rounded-[6px] border px-1 font-mono text-[10px] font-bold cursor-pointer ${
                      active ? 'border-[var(--kante-accent)] ring-1 ring-[var(--kante-accent)]' : 'border-[var(--kante-divider)]'
                    }`}
                    style={{ backgroundColor: preset.hex, color: '#121826' }}
                  >
                    {preset.shortLabel}
                  </button>
                );
              })}
            </div>
          </div>

          <SidebarNav activePage={page} onSelect={navigate} />
          <div className="flex flex-wrap gap-2 border-t border-[var(--kante-divider)] pt-4">
            <button
              type="button"
              onClick={() => setReducedMotion((v) => !v)}
              className="kante-btn kante-btn-surface min-h-[44px] flex-1 text-[12px]"
            >
              <Sparkles size={13} aria-hidden="true" />
              <span>{reducedMotion ? 'Motion: Reduced' : 'Motion: Expressive'}</span>
            </button>
            <a
              href="https://github.com/markymakes-dev/kante"
              target="_blank"
              rel="noreferrer"
              className="kante-btn kante-btn-surface min-h-[44px] flex-1 text-[12px]"
            >
              <span>GitHub</span>
              <ExternalLink size={12} aria-hidden="true" />
            </a>
          </div>
        </div>
      </KanteSheet>

      <CommandSearch open={searchOpen} onOpenChange={setSearchOpen} onSelect={navigate} />
    </div>
    </KanteToastProvider>
  );
}
