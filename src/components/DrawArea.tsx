import { useOracleStore } from '@/store/useOracleStore';
import { PlayingCard } from './PlayingCard';
import { CountdownRing } from './CountdownRing';
import { cardId } from '@/lib/deck';

/** The central "oracle" — current card, countdown, and the predicted next card,
 *  dealt on a casino-green felt table. The next card flips face-up on reveal. */
export function DrawArea() {
  const phase = useOracleStore((s) => s.phase);
  const current = useOracleStore((s) => s.current);
  const revealed = useOracleStore((s) => s.revealed);

  const nextFaceUp = phase === 'result' && revealed !== null;

  return (
    <section className="w-full max-w-2xl">
      {/* Rail */}
      <div className="felt-rail rounded-[2rem] p-[3px] shadow-card sm:rounded-[2.5rem]">
        {/* Felt */}
        <div className="casino-felt relative overflow-hidden rounded-[1.85rem] sm:rounded-[2.35rem]">
          <div className="casino-felt-vignette pointer-events-none absolute inset-0 rounded-[inherit]" />

          <div className="relative flex items-center justify-center gap-3 px-4 py-6 sm:gap-6 sm:px-8 sm:py-8">
            {/* Current / reference card */}
            <div className="flex flex-col items-center gap-2">
              <span className="rounded-full bg-black/25 px-2.5 py-0.5 font-mono text-[9px] uppercase tracking-widest text-white/70">
                Current
              </span>
              <PlayingCard
                key={current ? cardId(current) : 'none'}
                card={current}
                size="lg"
                dealIn
              />
            </div>

            {/* Countdown / status */}
            <div className="flex flex-col items-center gap-1">
              <CountdownRing />
              <span className="font-mono text-[9px] uppercase tracking-widest text-white/60">
                {phase === 'betting' ? 'Bet' : phase === 'revealing' ? 'Draw' : 'Result'}
              </span>
            </div>

            {/* Predicted next card — flips face-up on reveal */}
            <div className="flex flex-col items-center gap-2">
              <span className="rounded-full bg-black/25 px-2.5 py-0.5 font-mono text-[9px] uppercase tracking-widest text-white/70">
                {phase === 'result' ? 'Revealed' : 'Predicting'}
              </span>
              <PlayingCard card={revealed} faceDown={!nextFaceUp} size="lg" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
