import type { BetOutcome, Card, Rank } from '@/types/oracle';
import { RANKS, isRed, rankValue } from './deck';

export type BetGroup = 'color' | 'suit' | 'range' | 'parity' | 'type' | 'move' | 'rank' | 'special';

export interface BetDef {
  id: string;
  group: BetGroup;
  label: string;
  /** Short payout label, e.g. "1:1", "3:1", "12:1". */
  payoutLabel: string;
  /** Profit multiplier X in "X:1". Return on win = stake * (1 + X). */
  payout: number;
  /** Resolves this bet against the revealed card, given the previous card. */
  resolve: (next: Card, prev: Card) => BetOutcome;
}

const PRIME_VALUES = new Set([2, 3, 5, 7, 11, 13]);
const winLose = (won: boolean): BetOutcome => (won ? 'win' : 'lose');

function def(
  id: string,
  group: BetGroup,
  label: string,
  payout: number,
  resolve: (next: Card, prev: Card) => BetOutcome,
): BetDef {
  const payoutLabel = Number.isInteger(payout) ? `${payout}:1` : `${payout.toFixed(1)}:1`;
  return { id, group, label, payout, payoutLabel, resolve };
}

export const BET_DEFS: readonly BetDef[] = [
  // Colour (1:1)
  def('color:red', 'color', 'Red', 1, (n) => winLose(isRed(n.suit))),
  def('color:black', 'color', 'Black', 1, (n) => winLose(!isRed(n.suit))),

  // Suit (3:1)
  def('suit:hearts', 'suit', 'Hearts', 3, (n) => winLose(n.suit === 'hearts')),
  def('suit:diamonds', 'suit', 'Diamonds', 3, (n) => winLose(n.suit === 'diamonds')),
  def('suit:clubs', 'suit', 'Clubs', 3, (n) => winLose(n.suit === 'clubs')),
  def('suit:spades', 'suit', 'Spades', 3, (n) => winLose(n.suit === 'spades')),

  // High / Low (1:1) — 7 pushes
  def('range:high', 'range', 'High', 1, (n) => {
    const v = rankValue(n);
    if (v === 7) return 'push';
    return winLose(v >= 8);
  }),
  def('range:low', 'range', 'Low', 1, (n) => {
    const v = rankValue(n);
    if (v === 7) return 'push';
    return winLose(v <= 6);
  }),

  // Even / Odd (1:1) — A=1, J=11, Q=12, K=13
  def('parity:even', 'parity', 'Even', 1, (n) => winLose(rankValue(n) % 2 === 0)),
  def('parity:odd', 'parity', 'Odd', 1, (n) => winLose(rankValue(n) % 2 === 1)),

  // Type bets
  def('type:face', 'type', 'Face', 3, (n) => winLose(rankValue(n) >= 11)),
  def('type:royal', 'type', 'Royal', 2, (n) => winLose(n.rank === 'A' || rankValue(n) >= 11)),
  def('type:number', 'type', 'Number', 0.4, (n) => {
    const v = rankValue(n);
    return winLose(v >= 2 && v <= 10);
  }),

  // Higher / Lower vs current card (1:1) — tie pushes
  def('move:higher', 'move', 'Higher', 1, (n, p) => {
    const d = rankValue(n) - rankValue(p);
    if (d === 0) return 'push';
    return winLose(d > 0);
  }),
  def('move:lower', 'move', 'Lower', 1, (n, p) => {
    const d = rankValue(n) - rankValue(p);
    if (d === 0) return 'push';
    return winLose(d < 0);
  }),

  // Special side bets
  def('special:pair', 'special', 'Pair', 12, (n, p) => winLose(n.rank === p.rank)),
  def('special:lucky7', 'special', 'Lucky 7', 10, (n) => winLose(n.rank === '7')),
  def('special:prime', 'special', 'Prime', 2.5, (n) => winLose(PRIME_VALUES.has(rankValue(n)))),

  // Exact rank (12:1)
  ...RANKS.map((rank: Rank) =>
    def(`rank:${rank}`, 'rank', rank, 12, (n) => winLose(n.rank === rank)),
  ),
];

export const BET_MAP: ReadonlyMap<string, BetDef> = new Map(BET_DEFS.map((b) => [b.id, b]));

export function getBet(id: string): BetDef | undefined {
  return BET_MAP.get(id);
}
