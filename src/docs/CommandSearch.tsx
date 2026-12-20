import { useEffect, useMemo, useRef, useState } from 'react';
import { Dialog } from '@base-ui/react/dialog';
import { ArrowRight, Search, X } from 'lucide-react';
import { KanteStamp } from '../../packages/kante/components';
import { DOC_PAGES, type DocPageId } from './docsData';

export interface CommandSearchProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSelect: (pageId: DocPageId) => void;
}

export function CommandSearch({ open, onOpenChange, onSelect }: CommandSearchProps) {
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement | null>(null);

  const matches = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return DOC_PAGES;
    return DOC_PAGES.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.section.toLowerCase().includes(q) ||
        p.keywords.some((kw) => kw.includes(q)),
    );
  }, [query]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query, open]);

  useEffect(() => {
    if (!open) {
      setQuery('');
      return;
    }
    const id = requestAnimationFrame(() => inputRef.current?.focus());
    return () => cancelAnimationFrame(id);
  }, [open]);

  const pick = (pageId: DocPageId) => {
    onSelect(pageId);
    onOpenChange(false);
  };

  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Backdrop className="fixed inset-0 z-50 bg-[#121826]/60 backdrop-blur-[1px]" />
        <Dialog.Viewport className="fixed inset-0 z-50 flex items-start justify-center p-3 pt-[10vh] sm:p-6">
          <Dialog.Popup
            data-slot="kante-command-search"
            aria-label="Search documentation"
            className="kante-modal-popup flex w-full max-w-[540px] flex-col overflow-hidden"
          >
            <div className="flex items-center gap-2 border-b-[1.5px] border-[var(--kante-border)] bg-[var(--kante-surface)] px-3.5 py-2.5">
              <Search size={16} aria-hidden="true" className="shrink-0 text-[var(--kante-ink-muted)]" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'ArrowDown') {
                    e.preventDefault();
                    setActiveIndex((prev) => Math.min(matches.length - 1, prev + 1));
                  } else if (e.key === 'ArrowUp') {
                    e.preventDefault();
                    setActiveIndex((prev) => Math.max(0, prev - 1));
                  } else if (e.key === 'Enter' && matches[activeIndex]) {
                    e.preventDefault();
                    pick(matches[activeIndex].id);
                  }
                }}
                placeholder="Search components, tokens, physics…"
                className="h-[40px] w-full min-w-0 flex-1 bg-transparent text-[14px] font-medium text-[var(--kante-ink)] placeholder:text-[var(--kante-ink-muted)] focus:outline-none focus-visible:outline-none"
              />
              <Dialog.Close
                type="button"
                aria-label="Close search"
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-[6px] border border-[var(--kante-divider)] bg-[var(--kante-surface-subtle)] text-[var(--kante-ink)] hover:bg-[var(--kante-accent)] hover:text-[var(--kante-accent-fg)] cursor-pointer"
              >
                <X size={15} aria-hidden="true" />
              </Dialog.Close>
            </div>

            <div className="max-h-[58vh] overflow-y-auto divide-y divide-[var(--kante-divider)]">
              {matches.length === 0 ? (
                <p className="px-4 py-8 text-center text-[13px] text-[var(--kante-ink-muted)]">
                  No documentation pages match &ldquo;{query}&rdquo;.
                </p>
              ) : (
                matches.map((item, idx) => {
                  const selected = idx === activeIndex;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onMouseEnter={() => setActiveIndex(idx)}
                      onClick={() => pick(item.id)}
                      className={`flex w-full items-center justify-between gap-3 px-4 py-3 text-left transition-colors cursor-pointer ${
                        selected
                          ? 'bg-[color-mix(in_srgb,var(--kante-accent)_18%,var(--kante-surface))]'
                          : 'hover:bg-[var(--kante-surface-subtle)]'
                      }`}
                    >
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="font-display text-[13.5px] font-bold text-[var(--kante-ink)]">
                            {item.title}
                          </span>
                          <KanteStamp variant="muted" showPip={false}>
                            {item.section}
                          </KanteStamp>
                          {item.badge ? (
                            <KanteStamp tone="cobalt" showPip={false}>
                              {item.badge}
                            </KanteStamp>
                          ) : null}
                        </div>
                        <p className="mt-0.5 truncate text-[12px] text-[var(--kante-ink-muted)]">
                          {item.description}
                        </p>
                      </div>
                      <ArrowRight
                        size={14}
                        aria-hidden="true"
                        className="shrink-0 text-[var(--kante-ink-muted)]"
                      />
                    </button>
                  );
                })
              )}
            </div>

            <div className="flex items-center justify-between border-t border-[var(--kante-divider)] bg-[var(--kante-surface-subtle)] px-3.5 py-2 font-mono text-[10.5px] text-[var(--kante-ink-muted)]">
              <span>↑↓ navigate · Enter open</span>
              <span>Esc close</span>
            </div>
          </Dialog.Popup>
        </Dialog.Viewport>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
