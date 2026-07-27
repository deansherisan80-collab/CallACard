import { useEffect, useRef, type ReactNode } from 'react';
import { useUiStore } from '@/store/useUiStore';
import { Icon } from './Icon';

interface ModalProps {
  title: string;
  icon: string;
  children: ReactNode;
}

/** Bottom-sheet on mobile, centered dialog on desktop. Rendered at app root. */
export function Modal({ title, icon, children }: ModalProps) {
  const close = useUiStore((s) => s.close);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close();
    };
    window.addEventListener('keydown', onKey);
    panelRef.current?.focus();
    return () => window.removeEventListener('keydown', onKey);
  }, [close]);

  return (
    <div className="fixed inset-0 z-[80] flex items-end justify-center sm:items-center">
      <button
        type="button"
        aria-label="Close"
        tabIndex={-1}
        onClick={close}
        className="absolute inset-0 cursor-default bg-black/60 backdrop-blur-sm"
      />
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-label={title}
        tabIndex={-1}
        className="glass-panel relative z-10 max-h-[85dvh] w-full overflow-y-auto rounded-t-2xl border-white/10 p-lg outline-none scrollbar-hide sm:w-[26rem] sm:rounded-2xl"
      >
        <header className="mb-4 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-primary/30 bg-primary/10">
              <Icon name={icon} className="text-primary" />
            </span>
            <h2 className="text-headline-sm font-semibold text-on-surface">{title}</h2>
          </div>
          <button
            type="button"
            onClick={close}
            aria-label="Close"
            className="flex h-10 w-10 items-center justify-center rounded-xl text-on-surface-variant transition hover:bg-white/5 hover:text-on-surface active:scale-95"
          >
            <Icon name="close" />
          </button>
        </header>
        {children}
      </div>
    </div>
  );
}
