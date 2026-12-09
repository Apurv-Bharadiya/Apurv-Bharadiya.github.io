import { useEffect } from 'react';
import { X, ArrowUpRight, Quote } from 'lucide-react';
import type { PortfolioItem } from '../data/content';
import { ItemIcon } from './ItemIcon';

export function ProjectDrawer({
  item,
  onClose,
  onCite,
}: {
  item: PortfolioItem | null;
  onClose: () => void;
  onCite: (key: string) => void;
}) {
  useEffect(() => {
    if (!item) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [item, onClose]);

  if (!item) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/70 backdrop-blur-xs">
      <div className="fixed inset-0" onClick={onClose} aria-hidden="true" />
      <aside
        role="dialog"
        aria-modal="true"
        aria-label={item.title}
        className="drawer-enter relative z-10 flex h-full w-full max-w-xl flex-col overflow-y-auto border-l border-zinc-200 bg-[#f7f7f5] p-7 text-zinc-900 shadow-2xl dark:border-zinc-800 dark:bg-[#050505] dark:text-zinc-100"
      >
        <div className="flex items-start justify-between gap-4 border-b border-zinc-200 pb-5 dark:border-zinc-800">
          <div className="flex items-center gap-3.5">
            <ItemIcon type={item.iconType} accent={item.accent} />
            <div>
              <div className="font-mono text-xs text-zinc-500">{item.locationDate}</div>
              <h2 className="text-xl font-bold tracking-tight">{item.title}</h2>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="rounded-lg border border-zinc-300 p-2 text-zinc-600 transition hover:bg-zinc-200 dark:border-zinc-800 dark:text-zinc-400 dark:hover:bg-zinc-900"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <p className="mt-5 text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">
          {item.summary}
        </p>

        <div className="mt-6 space-y-5">
          <div className="rounded-lg border border-zinc-200 bg-white/80 p-4 dark:border-zinc-800 dark:bg-zinc-950/80">
            <div className="font-mono text-[11px] font-semibold uppercase tracking-wider text-amber-600 dark:text-amber-400">
              Problem Statement
            </div>
            <p className="mt-1.5 text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">
              {item.problem}
            </p>
          </div>

          <div className="rounded-lg border border-zinc-200 bg-white/80 p-4 dark:border-zinc-800 dark:bg-zinc-950/80">
            <div className="font-mono text-[11px] font-semibold uppercase tracking-wider text-cyan-600 dark:text-cyan-400">
              My Role &amp; Method
            </div>
            <p className="mt-1.5 text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">
              {item.myRole}
            </p>
          </div>

          <div className="rounded-lg border border-zinc-200 bg-white/80 p-4 dark:border-zinc-800 dark:bg-zinc-950/80">
            <div className="font-mono text-[11px] font-semibold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
              Verified Outcome
            </div>
            <p className="mt-1.5 text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">
              {item.outcome}
            </p>
          </div>

          <div>
            <div className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
              Tools &amp; Stack
            </div>
            <div className="mt-2 flex flex-wrap gap-2">
              {item.tools.split('·').map((tool) => (
                <span
                  key={tool}
                  className="rounded-md border border-zinc-300 bg-white px-2.5 py-1 font-mono text-xs text-zinc-700 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300"
                >
                  {tool.trim()}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-auto flex flex-wrap items-center gap-3 border-t border-zinc-200 pt-6 dark:border-zinc-800">
          <a
            href={item.linkUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 rounded-lg bg-zinc-900 px-4 py-2.5 text-sm font-medium text-white transition hover:opacity-90 dark:bg-white dark:text-black"
          >
            {item.linkLabel}
            <ArrowUpRight className="h-4 w-4" />
          </a>

          {item.secondaryUrl && item.secondaryLabel && (
            <a
              href={item.secondaryUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-300 px-4 py-2.5 text-sm font-medium text-zinc-800 transition hover:bg-zinc-200 dark:border-zinc-700 dark:text-zinc-200 dark:hover:bg-zinc-900"
            >
              {item.secondaryLabel}
              <ArrowUpRight className="h-4 w-4" />
            </a>
          )}

          {item.citeKey && (
            <button
              type="button"
              onClick={() => onCite(item.citeKey!)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-indigo-500/40 bg-indigo-500/10 px-3.5 py-2.5 font-mono text-xs font-medium text-indigo-700 transition hover:bg-indigo-500/20 dark:text-indigo-300"
            >
              <Quote className="h-3.5 w-3.5" />
              BibTeX
            </button>
          )}
        </div>
      </aside>
    </div>
  );
}
