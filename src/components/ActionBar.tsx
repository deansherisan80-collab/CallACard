import { useOracleStore, selectTotalStaked, selectPotentialReturn } from '@/store/useOracleStore';
import { formatMoney } from '@/lib/format';
import { Icon } from './Icon';

/** Staked / potential summary plus reveal / undo / clear controls. */
export function ActionBar() {
  const phase = useOracleStore((s) => s.phase);
  const staked = useOracleStore(selectTotalStaked);
  const potential = useOracleStore(selectPotentialReturn);
  const placedCount = useOracleStore((s) => s.placed.length);
  const undoBet = useOracleStore((s) => s.undoBet);
  const clearBets = useOracleStore((s) => s.clearBets);
  const reveal = useOracleStore((s) => s.reveal);

  const betting = phase === 'betting';
  const canReveal = betting && staked > 0;

  return (
    <div className="flex items-center gap-2 sm:gap-3">
      <div className="flex flex-1 items-center justify-between rounded-xl border border-white/5 bg-surface-container-low/90 px-3 py-2 backdrop-blur-md">
        <div className="flex flex-col">
          <span className="font-mono text-[9px] uppercase tracking-widest text-on-surface-variant">
            In Play
          </span>
          <span className="font-mono text-sm text-on-surface">{formatMoney(staked)}</span>
        </div>
        <div className="flex flex-col text-right">
          <span className="font-mono text-[9px] uppercase tracking-widest text-on-surface-variant">
            Potential
          </span>
          <span className="font-mono text-sm text-secondary">{formatMoney(potential)}</span>
        </div>
      </div>

      <button
        type="button"
        onClick={undoBet}
        disabled={!betting || placedCount === 0}
        aria-label="Undo last bet"
        className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-surface-container-highest text-on-surface-variant transition hover:text-on-surface active:scale-95 disabled:opacity-40"
      >
        <Icon name="undo" />
      </button>
      <button
        type="button"
        onClick={clearBets}
        disabled={!betting || staked === 0}
        aria-label="Clear all bets"
        className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-surface-container-highest text-on-surface-variant transition hover:text-error active:scale-95 disabled:opacity-40"
      >
        <Icon name="delete" />
      </button>

      <button
        type="button"
        onClick={() => void reveal()}
        disabled={!canReveal}
        className="flex h-12 shrink-0 items-center justify-center gap-2 rounded-xl bg-primary-container px-5 font-bold uppercase tracking-wide text-on-primary-container shadow-glow-emerald-lg transition-all active:scale-95 disabled:opacity-40 disabled:shadow-none sm:px-8"
      >
        {phase === 'revealing' ? (
          <Icon name="progress_activity" className="animate-spin" />
        ) : (
          <>
            <Icon name="bolt" filled />
            Reveal
          </>
        )}
      </button>
    </div>
  );
}
