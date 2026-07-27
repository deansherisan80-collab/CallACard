import { useOracleStore } from '@/store/useOracleStore';
import { useUiStore, type ModalId } from '@/store/useUiStore';
import { formatMoney } from '@/lib/format';
import { LastDrawn } from './LastDrawn';
import { Icon } from './Icon';

const LINKS: { icon: string; label: string; modal: ModalId }[] = [
  { icon: 'rule', label: 'Game Rules', modal: 'rules' },
  { icon: 'verified_user', label: 'Provably Fair', modal: 'fair' },
  { icon: 'receipt_long', label: 'Transactions', modal: 'history' },
  { icon: 'health_and_safety', label: 'Responsible Gaming', modal: 'responsible' },
  { icon: 'help_outline', label: 'Support', modal: 'support' },
];

/** Desktop-only left rail (VIP, links, balance, recent draws). */
export function SideNav() {
  const balance = useOracleStore((s) => s.balance);
  const activeModal = useUiStore((s) => s.activeModal);
  const openModal = useUiStore((s) => s.open);

  return (
    <aside className="hidden w-72 shrink-0 flex-col gap-6 border-r border-white/5 bg-surface-container p-lg lg:flex">
      <div className="flex items-center gap-3">
        <span className="flex h-12 w-12 items-center justify-center rounded-xl border border-primary/30 bg-primary/15">
          <Icon name="stars" className="text-primary" filled />
        </span>
        <div>
          <h3 className="font-bold text-primary">Elite Member</h3>
          <p className="font-mono text-xs text-on-surface-variant">VIP Level 4</p>
        </div>
      </div>

      <nav className="space-y-1">
        {LINKS.map((link) => {
          const active = activeModal === link.modal;
          return (
            <button
              key={link.label}
              type="button"
              onClick={() => openModal(link.modal)}
              aria-current={active ? 'true' : undefined}
              className={`flex w-full items-center gap-3 rounded-lg p-3 text-left transition-colors ${
                active
                  ? 'bg-primary/10 font-bold text-primary'
                  : 'text-on-surface-variant hover:bg-surface-bright'
              }`}
            >
              <Icon name={link.icon} />
              <span className="text-sm">{link.label}</span>
            </button>
          );
        })}
      </nav>

      <div className="mt-auto flex flex-col gap-4">
        <LastDrawn />
        <div className="glass-panel rounded-xl border-primary/20 p-4">
          <p className="font-mono text-[10px] uppercase tracking-widest text-on-surface-variant">
            Current Balance
          </p>
          <p className="font-mono text-2xl tracking-tight text-primary">{formatMoney(balance)}</p>
        </div>
      </div>
    </aside>
  );
}
