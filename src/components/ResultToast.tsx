import { useOracleStore } from '@/store/useOracleStore';
import { formatMoney } from '@/lib/format';
import { cardLabel } from '@/lib/deck';

/** Transient win/loss banner shown during the result phase. */
export function ResultToast() {
  const phase = useOracleStore((s) => s.phase);
  const lastRound = useOracleStore((s) => s.lastRound);

  if (phase !== 'result' || !lastRound) return null;

  const { net, card, totalStake } = lastRound;
  const won = net > 0;
  const played = totalStake > 0;

  const tone = !played
    ? 'border-white/10 text-on-surface-variant'
    : won
      ? 'border-primary/50 text-primary shadow-glow-emerald'
      : 'border-error/40 text-error';

  const title = !played ? cardLabel(card) : won ? `You win ${formatMoney(net)}` : 'No win';

  return (
    <div
      role="status"
      className={`pointer-events-none fixed left-1/2 top-24 z-40 -translate-x-1/2 animate-result-pop rounded-2xl border bg-surface-container/90 px-6 py-3 text-center backdrop-blur-md ${tone}`}
    >
      <p className="font-display-lg text-headline-md">{title}</p>
      <p className="font-mono text-xs text-on-surface-variant">Revealed {cardLabel(card)}</p>
    </div>
  );
}
