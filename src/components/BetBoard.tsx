import type { ReactNode } from 'react';
import { BetSlot } from './BetSlot';
import { getBet } from '@/lib/bets';
import { RANKS, SUIT_GLYPH } from '@/lib/deck';
import type { Suit } from '@/types/oracle';

function payout(id: string): string {
  return getBet(id)?.payoutLabel ?? '';
}

function Group({ title, children, className = '' }: { title: string; children: ReactNode; className?: string }) {
  return (
    <div className={`glass-panel space-y-2 rounded-xl p-3 ${className}`}>
      <p className="font-mono text-[10px] uppercase tracking-widest text-on-surface-variant">{title}</p>
      {children}
    </div>
  );
}

function Odds({ children }: { children: ReactNode }) {
  return <span className="font-mono text-[10px] text-on-surface-variant">{children}</span>;
}

const SUITS: { suit: Suit; id: string; red: boolean }[] = [
  { suit: 'hearts', id: 'suit:hearts', red: true },
  { suit: 'diamonds', id: 'suit:diamonds', red: true },
  { suit: 'clubs', id: 'suit:clubs', red: false },
  { suit: 'spades', id: 'suit:spades', red: false },
];

/** The full prediction board — every bet type, grouped. */
export function BetBoard() {
  return (
    <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
      {/* Colour */}
      <Group title="Colour">
        <div className="grid grid-cols-2 gap-2">
          <BetSlot betId="color:red" ariaLabel="Bet Red, pays 1 to 1" className="h-14 border-suit-red/20">
            <span className="text-headline-sm font-bold text-suit-red">RED</span>
            <Odds>1:1</Odds>
          </BetSlot>
          <BetSlot betId="color:black" ariaLabel="Bet Black, pays 1 to 1" className="h-14">
            <span className="text-headline-sm font-bold text-on-surface">BLACK</span>
            <Odds>1:1</Odds>
          </BetSlot>
        </div>
      </Group>

      {/* Suit */}
      <Group title="Suit · 3:1">
        <div className="grid grid-cols-4 gap-2">
          {SUITS.map(({ suit, id, red }) => (
            <BetSlot key={id} betId={id} ariaLabel={`Bet ${suit}, pays 3 to 1`} className="h-14">
              <span className={`text-2xl leading-none ${red ? 'text-suit-red' : 'text-on-surface'}`}>
                {SUIT_GLYPH[suit]}
              </span>
            </BetSlot>
          ))}
        </div>
      </Group>

      {/* Range + Parity */}
      <Group title="Range / Parity">
        <div className="grid grid-cols-2 gap-2">
          <BetSlot betId="range:high" ariaLabel="Bet High, 8 to King" className="h-12">
            <span className="text-xs font-bold">HIGH</span>
            <Odds>8–K</Odds>
          </BetSlot>
          <BetSlot betId="range:low" ariaLabel="Bet Low, Ace to 6" className="h-12">
            <span className="text-xs font-bold">LOW</span>
            <Odds>A–6</Odds>
          </BetSlot>
          <BetSlot betId="parity:even" ariaLabel="Bet Even, pays 1 to 1" className="h-12">
            <span className="text-xs font-bold">EVEN</span>
            <Odds>1:1</Odds>
          </BetSlot>
          <BetSlot betId="parity:odd" ariaLabel="Bet Odd, pays 1 to 1" className="h-12">
            <span className="text-xs font-bold">ODD</span>
            <Odds>1:1</Odds>
          </BetSlot>
        </div>
      </Group>

      {/* Type */}
      <Group title="Type">
        <div className="grid grid-cols-3 gap-2">
          <BetSlot betId="type:face" ariaLabel="Bet Face card, pays 3 to 1" className="h-12">
            <span className="text-xs font-bold">FACE</span>
            <Odds>{payout('type:face')}</Odds>
          </BetSlot>
          <BetSlot betId="type:royal" ariaLabel="Bet Royal, pays 2 to 1" className="h-12">
            <span className="text-xs font-bold">ROYAL</span>
            <Odds>{payout('type:royal')}</Odds>
          </BetSlot>
          <BetSlot betId="type:number" ariaLabel="Bet Number card" className="h-12">
            <span className="text-xs font-bold">NUM</span>
            <Odds>{payout('type:number')}</Odds>
          </BetSlot>
        </div>
      </Group>

      {/* Higher / Lower vs current */}
      <Group title="Vs Current">
        <div className="grid grid-cols-2 gap-2">
          <BetSlot betId="move:higher" ariaLabel="Bet Higher than current card" className="h-12">
            <span className="text-xs font-bold text-primary">HIGHER</span>
            <Odds>1:1</Odds>
          </BetSlot>
          <BetSlot betId="move:lower" ariaLabel="Bet Lower than current card" className="h-12">
            <span className="text-xs font-bold text-secondary">LOWER</span>
            <Odds>1:1</Odds>
          </BetSlot>
        </div>
      </Group>

      {/* Special side bets */}
      <Group title="Side Bets">
        <div className="grid grid-cols-3 gap-2">
          <BetSlot betId="special:pair" ariaLabel="Bet Pair, pays 12 to 1" className="h-12">
            <span className="text-xs font-bold">PAIR</span>
            <Odds>{payout('special:pair')}</Odds>
          </BetSlot>
          <BetSlot betId="special:lucky7" ariaLabel="Bet Lucky 7, pays 10 to 1" className="h-12">
            <span className="text-xs font-bold text-secondary">7</span>
            <Odds>{payout('special:lucky7')}</Odds>
          </BetSlot>
          <BetSlot betId="special:prime" ariaLabel="Bet Prime rank" className="h-12">
            <span className="text-xs font-bold">PRIME</span>
            <Odds>{payout('special:prime')}</Odds>
          </BetSlot>
        </div>
      </Group>

      {/* Exact rank grid */}
      <Group title="Exact Rank · 12:1" className="col-span-2 lg:col-span-4">
        <div className="grid grid-cols-7 gap-1.5 sm:grid-cols-13">
          {RANKS.map((rank) => (
            <BetSlot
              key={rank}
              betId={`rank:${rank}`}
              ariaLabel={`Bet exact rank ${rank}, pays 12 to 1`}
              className="aspect-square text-xs font-bold"
            >
              {rank}
            </BetSlot>
          ))}
        </div>
      </Group>
    </div>
  );
}
