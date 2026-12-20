import { useMemo, useState } from 'react';
import { Check, ExternalLink, Search } from 'lucide-react';
import { KanteStamp } from '../../packages/kante/components';
import { TOKEN_DIRECTORY } from './docsData';
import { CodeBlock } from './CodeBlock';

const DTCG_SNIPPET = `{
  "primitive": {
    "neutral": {
      "paper": { "1": { "$value": "oklch(0.971 0.011 94)" }, "12": { "$value": "oklch(0.208 0.029 262)" } },
      "obsidian": { "1": { "$value": "oklch(0.178 0.014 260)" }, "12": { "$value": "oklch(0.958 0.013 91)" } }
    }
  },
  "semantic": {
    "radius": { "swatch": "2px", "stamp": "4px", "control": "8px", "card": "10px", "dock": "16px" },
    "shadow": { "sm": "2px 2px 0px #121826", "md": "3px 3px 0px #121826", "lg": "4px 4px 0px #121826" }
  }
}`;

export function TokensReferencePage() {
  const [query, setQuery] = useState('');
  const [tab, setTab] = useState<'tokens' | 'ai'>('tokens');
  const [copiedName, setCopiedName] = useState<string | null>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return TOKEN_DIRECTORY;
    return TOKEN_DIRECTORY.filter(
      (t) =>
        t.name.toLowerCase().includes(q) ||
        t.tier.toLowerCase().includes(q) ||
        t.note.toLowerCase().includes(q) ||
        t.light.toLowerCase().includes(q),
    );
  }, [query]);

  const copyVar = async (name: string) => {
    try {
      await navigator.clipboard.writeText(`var(${name})`);
      setCopiedName(name);
      window.setTimeout(() => setCopiedName((prev) => (prev === name ? null : prev)), 1400);
    } catch {
      // Clipboard unavailable
    }
  };

  return (
    <div className="space-y-8">
      <section className="space-y-3">
        <div className="flex flex-wrap items-center gap-2">
          <KanteStamp tone="gold">Reference</KanteStamp>
          <KanteStamp tone="cobalt">W3C DTCG 2025.10</KanteStamp>
        </div>
        <h1 className="font-display text-[30px] font-bold tracking-[-0.03em] sm:text-[38px]">
          Tokens &amp; AI Reference
        </h1>
        <p className="max-w-2xl text-[14.5px] leading-relaxed text-[var(--kante-ink-muted)]">
          Search every CSS custom property shipped in <code>packages/kante/tokens.css</code> or grab
          the machine-readable <code>llms.txt</code> and <code>registry.json</code> endpoints.
        </p>
      </section>

      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setTab('tokens')}
          className={`kante-btn min-h-[44px] ${tab === 'tokens' ? 'kante-btn-accent' : 'kante-btn-surface'}`}
        >
          CSS Token Directory ({TOKEN_DIRECTORY.length})
        </button>
        <button
          type="button"
          onClick={() => setTab('ai')}
          className={`kante-btn min-h-[44px] ${tab === 'ai' ? 'kante-btn-accent' : 'kante-btn-surface'}`}
        >
          AI &amp; Registry Endpoints
        </button>
      </div>

      {tab === 'tokens' ? (
        <section className="space-y-4">
          <div className="relative max-w-md">
            <Search
              size={15}
              aria-hidden="true"
              className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[var(--kante-ink-muted)]"
            />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filter token name, tier, or note…"
              className="kante-input pl-9 text-[13px]"
            />
          </div>

          <div className="max-w-full overflow-x-auto rounded-[10px] border border-[var(--kante-border)] bg-[var(--kante-surface)]">
            <table className="w-full min-w-[600px] border-collapse text-left text-[12px]">
              <thead>
                <tr className="border-b border-[var(--kante-border)] bg-[var(--kante-surface-subtle)] font-mono text-[11px] font-bold uppercase tracking-wider text-[var(--kante-ink-muted)]">
                  <th className="px-3.5 py-2.5">Token</th>
                  <th className="px-3.5 py-2.5">Tier</th>
                  <th className="px-3.5 py-2.5">Paper Light</th>
                  <th className="px-3.5 py-2.5">Obsidian Dark</th>
                  <th className="px-3.5 py-2.5">Notes</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--kante-divider)]">
                {filtered.map((row) => (
                  <tr key={row.name} className="align-middle hover:bg-[var(--kante-surface-subtle)]/60">
                    <td className="whitespace-nowrap px-3.5 py-2.5">
                      <button
                        type="button"
                        onClick={() => void copyVar(row.name)}
                        className="inline-flex items-center gap-1.5 font-mono text-[11.5px] font-bold text-[var(--kante-ink)] hover:text-[var(--kante-cobalt-text)] cursor-pointer"
                      >
                        <span>{row.name}</span>
                        {copiedName === row.name ? (
                          <Check size={12} className="text-[var(--kante-emerald-text)]" aria-hidden="true" />
                        ) : null}
                      </button>
                    </td>
                    <td className="px-3.5 py-2.5">
                      <KanteStamp variant="muted" showPip={false}>
                        {row.tier}
                      </KanteStamp>
                    </td>
                    <td className="whitespace-nowrap px-3.5 py-2.5 font-mono text-[11px] text-[var(--kante-ink-muted)]">
                      {row.light}
                    </td>
                    <td className="whitespace-nowrap px-3.5 py-2.5 font-mono text-[11px] text-[var(--kante-ink-muted)]">
                      {row.dark}
                    </td>
                    <td className="px-3.5 py-2.5 text-[var(--kante-ink-muted)]">{row.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      ) : (
        <section className="space-y-5">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="kante-card-sm space-y-2.5 p-5">
              <KanteStamp tone="emerald">Live Endpoint</KanteStamp>
              <h2 className="font-display text-[18px] font-bold">/llms.txt</h2>
              <p className="text-[12.5px] leading-relaxed text-[var(--kante-ink-muted)]">
                Compact design system briefing for Cursor, Claude, Gemini, and coding agents.
              </p>
              <a
                href="/llms.txt"
                target="_blank"
                rel="noreferrer"
                className="kante-btn kante-btn-surface inline-flex min-h-[44px]"
              >
                <span>Open llms.txt</span>
                <ExternalLink size={13} aria-hidden="true" />
              </a>
            </div>
            <div className="kante-card-sm space-y-2.5 p-5">
              <KanteStamp tone="cobalt">shadcn CLI v4</KanteStamp>
              <h2 className="font-display text-[18px] font-bold">/registry.json</h2>
              <p className="text-[12.5px] leading-relaxed text-[var(--kante-ink-muted)]">
                15 registry items mapping tokens, motion helpers, and every React primitive.
              </p>
              <a
                href="/registry.json"
                target="_blank"
                rel="noreferrer"
                className="kante-btn kante-btn-surface inline-flex min-h-[44px]"
              >
                <span>Open registry.json</span>
                <ExternalLink size={13} aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="space-y-2">
            <h3 className="font-display text-[17px] font-bold">
              W3C DTCG 2025.10 Preview (tokens.dtcg.json)
            </h3>
            <CodeBlock code={DTCG_SNIPPET} label="packages/kante/tokens.dtcg.json" language="json" />
          </div>
        </section>
      )}
    </div>
  );
}
