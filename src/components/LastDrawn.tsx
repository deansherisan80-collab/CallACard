import { useOracleStore } from '@/store/useOracleStore';
import { isRed, SUIT_GLYPH } from '@/lib/deck';

/** Horizontal strip of recently revealed cards, tinted by win/loss. */
export function LastDrawn() {
  const history = useOracleStore((s) => s.history);

  return (
    <div className="flex flex-col gap-1.5">
      <span className="font-mono text-[10px] uppercase tracking-widest text-on-surface-variant">
        Last Drawn
      </span>
      {history.length === 0 ? (
        <p className="font-mono text-[11px] text-on-surface-variant/60">No rounds yet.</p>
      ) : (
        <div className="flex gap-1.5 overflow-x-auto scrollbar-hide">
          {history.map((entry) => {
            const red = isRed(entry.card.suit);
            const ring =
              entry.net > 0
                ? 'ring-1 ring-primary/60'
                : entry.net < 0
                  ? 'ring-1 ring-error/50'
                  : 'ring-1 ring-white/10';
            return (
              <div
                key={entry.id}
                className={`flex h-11 w-8 shrink-0 flex-col items-center justify-center rounded bg-white font-bold shadow-sm ${ring}`}
                title={entry.net > 0 ? `Won on ${entry.card.rank}` : `Revealed ${entry.card.rank}`}
              >
                <span className={red ? 'text-suit-red' : 'text-suit-black'}>{entry.card.rank}</span>
                <span className={`text-xs ${red ? 'text-suit-red' : 'text-suit-black'}`}>
                  {SUIT_GLYPH[entry.card.suit]}
                </span>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
