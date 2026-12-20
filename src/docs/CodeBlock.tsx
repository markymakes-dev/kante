import { useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { KanteStamp } from '../../packages/kante/components';

export interface CodeBlockProps {
  code: string;
  label?: string;
  language?: string;
}

export function CodeBlock({ code, label, language = 'tsx' }: CodeBlockProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1500);
    } catch {
      // Clipboard API restricted
    }
  };

  return (
    <div className="min-w-0 max-w-full overflow-hidden rounded-[10px] border-[1.5px] border-[var(--kante-border)] bg-[#0E1117] text-[#F4F1E8]">
      <div className="flex items-center justify-between gap-2 border-b border-white/15 bg-[#161B26] px-3 py-2">
        <div className="flex min-w-0 items-center gap-2">
          <KanteStamp variant="gold" showPip={false}>
            {language.toUpperCase()}
          </KanteStamp>
          {label ? (
            <span className="truncate font-mono text-[11.5px] text-[#94A3B8]">{label}</span>
          ) : null}
        </div>
        <button
          type="button"
          onClick={() => void handleCopy()}
          className="inline-flex min-h-[36px] shrink-0 items-center gap-1.5 rounded-[6px] border border-white/20 bg-white/5 px-2.5 py-1 font-mono text-[11px] font-bold text-[#F4F1E8] transition-colors hover:bg-[#F5C518] hover:text-[#121826] cursor-pointer"
        >
          {copied ? <Check size={13} aria-hidden="true" /> : <Copy size={13} aria-hidden="true" />}
          <span>{copied ? 'Copied' : 'Copy'}</span>
        </button>
      </div>
      <pre className="m-0 max-w-full overflow-x-auto p-4 font-mono text-[12px] leading-relaxed text-[#E2E8F0]">
        <code>{code}</code>
      </pre>
    </div>
  );
}

export interface PropRow {
  prop: string;
  type: string;
  defaultValue?: string;
  description: string;
}

export function PropsTable({ rows }: { rows: PropRow[] }) {
  return (
    <div className="max-w-full overflow-x-auto rounded-[10px] border border-[var(--kante-border)] bg-[var(--kante-surface)]">
      <table className="w-full min-w-[540px] border-collapse text-left text-[12.5px]">
        <thead>
          <tr className="border-b border-[var(--kante-border)] bg-[var(--kante-surface-subtle)] font-mono text-[11px] font-bold uppercase tracking-wider text-[var(--kante-ink-muted)]">
            <th className="px-3.5 py-2.5">Prop</th>
            <th className="px-3.5 py-2.5">Type</th>
            <th className="px-3.5 py-2.5">Default</th>
            <th className="px-3.5 py-2.5">Description</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-[var(--kante-divider)]">
          {rows.map((row) => (
            <tr key={row.prop} className="align-top">
              <td className="whitespace-nowrap px-3.5 py-2.5 font-mono text-[12px] font-bold text-[var(--kante-ink)]">
                {row.prop}
              </td>
              <td className="px-3.5 py-2.5 font-mono text-[11.5px] text-[var(--kante-cobalt-text)]">
                {row.type}
              </td>
              <td className="whitespace-nowrap px-3.5 py-2.5 font-mono text-[11.5px] text-[var(--kante-ink-muted)]">
                {row.defaultValue ?? '—'}
              </td>
              <td className="px-3.5 py-2.5 text-[var(--kante-ink-muted)] leading-relaxed">
                {row.description}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
