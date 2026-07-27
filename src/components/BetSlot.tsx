import type { ReactNode } from 'react';
import { useOracleStore } from '@/store/useOracleStore';
import { formatChip } from '@/lib/format';
import type { BetOutcome } from '@/types/oracle';

interface BetSlotProps {
  betId: string;
  children: ReactNode;
  /** Extra classes for the resting (no-result) state. */
  className?: string;
  ariaLabel: string;
}

const OUTCOME_RING: Record<BetOutcome, string> = {
  win: 'ring-2 ring-primary shadow-glow-emerald animate-win-ring',
  lose: 'opacity-40',
  push: 'ring-2 ring-secondary/60',
};

export function BetSlot({ betId, children, className = '', ariaLabel }: BetSlotProps) {
  const stake = useOracleStore((s) => s.stakes[betId] ?? 0);
  const phase = useOracleStore((s) => s.phase);
  const outcome = useOracleStore((s) => s.results?.[betId]);
  const placeBet = useOracleStore((s) => s.placeBet);

  const settling = phase !== 'betting';
  const outcomeClass = outcome ? OUTCOME_RING[outcome] : '';
  const stakedClass = stake > 0 && !outcome ? 'ring-2 ring-primary/60 bg-primary/5' : '';

  return (
    <button
      type="button"
      onClick={() => placeBet(betId)}
      disabled={settling}
      aria-label={ariaLabel}
      className={`relative flex flex-col items-center justify-center rounded-lg border border-white/5 bg-surface-container-highest/70 transition-all duration-150 hover:bg-white/5 active:scale-95 disabled:cursor-not-allowed ${stakedClass} ${outcomeClass} ${className}`}
    >
      {children}
      {stake > 0 && (
        <span className="absolute -right-1.5 -top-1.5 flex h-6 min-w-6 animate-chip-drop items-center justify-center rounded-full border-2 border-primary bg-surface-container px-1 font-mono text-[10px] font-bold text-primary shadow-chip">
          {formatChip(stake)}
        </span>
      )}
    </button>
  );
}
