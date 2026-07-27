import { useOracleStore } from '@/store/useOracleStore';
import { useUiStore } from '@/store/useUiStore';
import { formatMoney } from '@/lib/format';
import { Icon } from './Icon';

export function TopBar() {
  const balance = useOracleStore((s) => s.balance);
  const openModal = useUiStore((s) => s.open);

  return (
    <header className="fixed top-0 z-50 flex h-16 w-full items-center justify-between border-b border-white/10 bg-surface-container-low/90 px-margin-mobile backdrop-blur-md md:px-6">
      <div className="flex items-center gap-3">
        <span className="flex h-10 w-10 items-center justify-center rounded-full border border-primary/40 bg-primary/10 shadow-glow-emerald">
          <Icon name="playing_cards" className="text-primary" filled />
        </span>
        <span className="hidden font-display-lg text-headline-md tracking-tight text-primary sm:inline">
          CARD ORACLE
        </span>
      </div>

      <div className="flex items-center gap-3">
        <div className="flex flex-col items-end">
          <span className="font-mono text-[9px] uppercase tracking-widest text-on-surface-variant">
            Balance
          </span>
          <span className="font-mono text-sm text-primary">{formatMoney(balance)}</span>
        </div>
        <button
          type="button"
          aria-label="Round history"
          onClick={() => openModal('history')}
          className="flex h-10 w-10 items-center justify-center rounded-xl text-primary transition hover:bg-white/5 active:scale-95"
        >
          <Icon name="history" />
        </button>
      </div>
    </header>
  );
}
