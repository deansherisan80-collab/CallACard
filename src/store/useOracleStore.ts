import { create } from 'zustand';
import type { BetOutcome, Card, GamePhase } from '@/types/oracle';
import { getBet } from '@/lib/bets';
import { createMockOracleConnection } from '@/services/mockOracleConnection';
import type { OracleConnection } from '@/services/oracleConnection';

export const CHIPS: readonly number[] = [1, 5, 25, 100, 500];
export const ROUND_SECONDS = 12;
const RESULT_MS = 3000;

const connection: OracleConnection = createMockOracleConnection({
  seed: 20260727,
  startingBalance: 1250,
});

interface RoundResult {
  card: Card;
  prev: Card;
  totalStake: number;
  totalReturn: number;
  net: number;
}

interface HistoryEntry {
  id: string;
  card: Card;
  net: number;
}

interface OracleState {
  ready: boolean;
  phase: GamePhase;
  balance: number;
  current: Card | null;
  revealed: Card | null;

  selectedChip: number;
  stakes: Record<string, number>;
  /** Ordered stack of placed chips for undo. */
  placed: Array<{ betId: string; amount: number }>;

  results: Record<string, BetOutcome> | null;
  lastRound: RoundResult | null;
  history: HistoryEntry[];

  timeLeft: number;
  /** When true, the countdown auto-draw is frozen (manual Reveal still works). */
  paused: boolean;

  init: () => void;
  setChip: (amount: number) => void;
  placeBet: (betId: string) => void;
  undoBet: () => void;
  clearBets: () => void;
  tick: () => void;
  reveal: () => Promise<void>;
  togglePause: () => void;
  addFunds: (amount: number) => void;
}

function totalStaked(stakes: Record<string, number>): number {
  let sum = 0;
  for (const v of Object.values(stakes)) sum += v;
  return sum;
}

export const useOracleStore = create<OracleState>((set, get) => ({
  ready: false,
  phase: 'betting',
  balance: 1250,
  current: null,
  revealed: null,

  selectedChip: 25,
  stakes: {},
  placed: [],

  results: null,
  lastRound: null,
  history: [],

  timeLeft: ROUND_SECONDS,
  paused: false,

  init: () => {
    const snap = connection.snapshot();
    set({ ready: true, balance: snap.balance, current: snap.current, timeLeft: ROUND_SECONDS });
  },

  setChip: (amount) => set({ selectedChip: amount }),

  placeBet: (betId) => {
    const { phase, selectedChip, balance, stakes, placed } = get();
    if (phase !== 'betting') return;
    if (!getBet(betId)) return;
    const available = balance - totalStaked(stakes);
    if (selectedChip > available) return;
    set({
      stakes: { ...stakes, [betId]: (stakes[betId] ?? 0) + selectedChip },
      placed: [...placed, { betId, amount: selectedChip }],
    });
  },

  undoBet: () => {
    const { phase, placed, stakes } = get();
    if (phase !== 'betting' || placed.length === 0) return;
    const last = placed[placed.length - 1];
    const next = { ...stakes };
    const remaining = (next[last.betId] ?? 0) - last.amount;
    if (remaining > 0) next[last.betId] = remaining;
    else delete next[last.betId];
    set({ stakes: next, placed: placed.slice(0, -1) });
  },

  clearBets: () => {
    if (get().phase !== 'betting') return;
    set({ stakes: {}, placed: [] });
  },

  tick: () => {
    const { phase, timeLeft, paused } = get();
    if (phase !== 'betting' || paused) return;
    if (timeLeft > 1) {
      set({ timeLeft: timeLeft - 1 });
    } else {
      set({ timeLeft: 0 });
      void get().reveal();
    }
  },

  reveal: async () => {
    const { phase, stakes, current } = get();
    if (phase !== 'betting' || !current) return;
    set({ phase: 'revealing' });

    const settle = await connection.settle(stakes);
    const net = settle.totalReturn - settle.totalStake;

    set({
      phase: 'result',
      revealed: settle.card,
      balance: settle.balance,
      results: settle.results,
      lastRound: {
        card: settle.card,
        prev: settle.prev,
        totalStake: settle.totalStake,
        totalReturn: settle.totalReturn,
        net,
      },
      history: [
        { id: `${settle.card.rank}_${settle.card.suit}_${get().history.length}`, card: settle.card, net },
        ...get().history,
      ].slice(0, 20),
    });

    window.setTimeout(() => {
      // Start a fresh round: the revealed card becomes the new reference.
      set({
        phase: 'betting',
        current: settle.card,
        revealed: null,
        stakes: {},
        placed: [],
        results: null,
        timeLeft: ROUND_SECONDS,
      });
    }, RESULT_MS);
  },

  togglePause: () => set((s) => ({ paused: !s.paused })),

  addFunds: (amount) => set({ balance: connection.deposit(amount) }),
}));

/** Selector helper: total currently staked across all bets. */
export function selectTotalStaked(state: OracleState): number {
  return totalStaked(state.stakes);
}

/** Selector helper: total potential return if every placed bet wins. */
export function selectPotentialReturn(state: OracleState): number {
  let sum = 0;
  for (const [betId, stake] of Object.entries(state.stakes)) {
    const bet = getBet(betId);
    if (bet) sum += stake * (1 + bet.payout);
  }
  return sum;
}
