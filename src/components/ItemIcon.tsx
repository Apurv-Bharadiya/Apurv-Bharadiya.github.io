import {
  Satellite,
  Terminal,
  BrainCircuit,
  CloudRain,
  Waves,
  Radar,
  Building2,
  BookOpen,
} from 'lucide-react';
import type { PortfolioItem } from '../data/content';

const ACCENT_STYLES: Record<PortfolioItem['accent'], string> = {
  cyan: 'border-cyan-500/35 bg-cyan-500/10 text-cyan-700 dark:text-cyan-300',
  emerald: 'border-emerald-500/35 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300',
  indigo: 'border-indigo-500/35 bg-indigo-500/10 text-indigo-700 dark:text-indigo-300',
  amber: 'border-amber-500/35 bg-amber-500/10 text-amber-700 dark:text-amber-300',
};

export function ItemIcon({
  type,
  accent,
}: {
  type: PortfolioItem['iconType'];
  accent: PortfolioItem['accent'];
}) {
  const Icon =
    type === 'sar'
      ? Satellite
      : type === 'ras'
        ? Terminal
        : type === 'geoai'
          ? BrainCircuit
          : type === 'runoff'
            ? CloudRain
            : type === 'jump'
              ? Waves
              : type === 'gpr'
                ? Radar
                : type === 'structure'
                  ? Building2
                  : BookOpen;

  return (
    <div
      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border ${ACCENT_STYLES[accent]}`}
    >
      <Icon className="h-5 w-5" />
    </div>
  );
}
