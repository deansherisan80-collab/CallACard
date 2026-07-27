import { useUiStore, type ModalId } from '@/store/useUiStore';
import { Icon } from './Icon';

interface NavItem {
  icon: string;
  label: string;
  /** Modal to open, or null for the main table view. */
  modal: ModalId | null;
}

const ITEMS: NavItem[] = [
  { icon: 'casino', label: 'Table', modal: null },
  { icon: 'payments', label: 'Bets', modal: 'bets' },
  { icon: 'analytics', label: 'Results', modal: 'history' },
  { icon: 'account_circle', label: 'Profile', modal: 'profile' },
];

export function BottomNav() {
  const activeModal = useUiStore((s) => s.activeModal);
  const open = useUiStore((s) => s.open);
  const close = useUiStore((s) => s.close);

  return (
    <nav className="fixed bottom-0 z-50 flex w-full items-center justify-around border-t border-white/5 bg-surface-container-lowest/80 px-2 py-2 pb-safe backdrop-blur-xl lg:hidden">
      {ITEMS.map((item) => {
        const active = item.modal === null ? activeModal === null : activeModal === item.modal;
        return (
          <button
            key={item.label}
            type="button"
            aria-label={item.label}
            aria-current={active ? 'page' : undefined}
            onClick={() => (item.modal ? open(item.modal) : close())}
            className={`flex flex-col items-center justify-center rounded-xl px-3 py-1 transition-colors ${
              active ? 'bg-primary/10 text-primary' : 'text-on-surface-variant hover:text-primary'
            }`}
          >
            <Icon name={item.icon} filled={active} />
            <span className="font-mono text-[10px]">{item.label}</span>
          </button>
        );
      })}
    </nav>
  );
}
