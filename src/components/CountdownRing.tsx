import { useOracleStore, ROUND_SECONDS } from '@/store/useOracleStore';

const R = 28;
const CIRCUMFERENCE = 2 * Math.PI * R;

/** Circular countdown used in the mobile draw area. */
export function CountdownRing() {
  const timeLeft = useOracleStore((s) => s.timeLeft);
  const phase = useOracleStore((s) => s.phase);

  const fraction = phase === 'betting' ? timeLeft / ROUND_SECONDS : 0;
  const offset = CIRCUMFERENCE * (1 - fraction);
  const urgent = phase === 'betting' && timeLeft <= 3;

  return (
    <div className="relative flex h-16 w-16 items-center justify-center">
      <svg className="h-full w-full -rotate-90" viewBox="0 0 64 64">
        <circle cx="32" cy="32" r={R} fill="transparent" stroke="currentColor" strokeWidth="2" className="text-surface-variant" />
        <circle
          cx="32"
          cy="32"
          r={R}
          fill="transparent"
          stroke={urgent ? '#e0473f' : '#ffb95f'}
          strokeWidth="3"
          strokeLinecap="round"
          strokeDasharray={CIRCUMFERENCE}
          strokeDashoffset={offset}
          style={{ transition: 'stroke-dashoffset 1s linear' }}
        />
      </svg>
      <span className={`absolute font-mono text-lg ${urgent ? 'text-suit-red' : 'text-secondary'}`}>
        {phase === 'betting' ? `${timeLeft}s` : '—'}
      </span>
    </div>
  );
}
