import { useEffect } from 'react';
import { useOracleStore } from '@/store/useOracleStore';
import { TopBar } from '@/components/TopBar';
import { SideNav } from '@/components/SideNav';
import { BottomNav } from '@/components/BottomNav';
import { DrawArea } from '@/components/DrawArea';
import { BetBoard } from '@/components/BetBoard';
import { ChipTray } from '@/components/ChipTray';
import { ActionBar } from '@/components/ActionBar';
import { LastDrawn } from '@/components/LastDrawn';
import { ResultToast } from '@/components/ResultToast';
import { ModalHost } from '@/components/ModalHost';

export default function App() {
  useEffect(() => {
    useOracleStore.getState().init();
    const id = window.setInterval(() => useOracleStore.getState().tick(), 1000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <div className="table-bg flex min-h-dvh flex-col">
      <TopBar />
      <ResultToast />

      <div className="flex flex-1 pt-16">
        <SideNav />

        <main className="flex flex-1 flex-col items-center gap-5 px-margin-mobile pb-44 pt-5 lg:px-xl lg:pb-10">
          {/* Recent draws (mobile — desktop shows them in the side rail) */}
          <div className="w-full lg:hidden">
            <LastDrawn />
          </div>

          <DrawArea />

          <div className="w-full max-w-5xl">
            <BetBoard />
          </div>

          {/* Controls: fixed dock on mobile (thumb reach), in-flow tray on desktop. */}
          <div className="fixed bottom-[60px] left-0 z-40 flex w-full max-w-5xl flex-col gap-2 px-margin-mobile lg:static lg:bottom-auto lg:left-auto lg:mx-auto lg:px-0">
            <ChipTray />
            <ActionBar />
          </div>
        </main>
      </div>

      <BottomNav />
      <ModalHost />
    </div>
  );
}
