import { CHIPS, useOracleStore } from '@/store/useOracleStore';
import { formatChip } from '@/lib/format';

const CHIP_STYLE: Record<number, string> = {
  1: 'border-slate-400 bg-slate-500/25 text-slate-200',
  5: 'border-sky-400 bg-sky-500/25 text-sky-200',
  25: 'border-red-400 bg-red-500/25 text-red-200',
  100: 'border-emerald-400 bg-emerald-500/25 text-emerald-200',
  500: 'border-amber-400 bg-amber-500/25 text-amber-200',
};

export function ChipTray() {
  const selectedChip = useOracleStore((s) => s.selectedChip);
  const setChip = useOracleStore((s) => s.setChip);

  return (
    <div
      role="radiogroup"
      aria-label="Chip value"
      className="flex items-center justify-between gap-1 rounded-2xl border border-white/5 bg-surface-container-low/90 p-2 backdrop-blur-md"
    >
      {CHIPS.map((chip) => {
        const active = chip === selectedChip;
        return (
          <button
            key={chip}
            type="button"
            role="radio"
            aria-checked={active}
            aria-label={`${chip} chip`}
            onClick={() => setChip(chip)}
            className={`flex items-center justify-center rounded-full border-2 font-mono font-bold shadow-chip transition-all ${
              CHIP_STYLE[chip]
            } ${
              active
                ? 'h-14 w-14 border-4 text-sm shadow-glow-emerald ring-2 ring-primary/50 -translate-y-1'
                : 'h-12 w-12 text-xs hover:-translate-y-0.5'
            }`}
          >
            {formatChip(chip)}
          </button>
        );
      })}
    </div>
  );
}
