import type { BetOutcome, Card } from '@/types/oracle';
import { buildDeck, mulberry32, shuffle } from '@/lib/deck';
import { getBet } from '@/lib/bets';
import type { OracleConnection, SettleResult } from './oracleConnection';

export interface MockOptions {
  seed?: number;
  startingBalance?: number;
  revealLatencyMs?: number;
}

/**
 * Local stand-in for the certified game server. It OWNS the deck, the RNG, the
 * balance and the settlement rule. The client cannot see or influence any of it.
 */
class MockOracleConnection implements OracleConnection {
  private readonly rng: () => number;
  private readonly latency: number;
  private deck: Card[] = [];
  private balance: number;
  private current: Card;

  constructor(options: MockOptions = {}) {
    this.rng = mulberry32(options.seed ?? 20260727);
    this.latency = options.revealLatencyMs ?? 620;
    this.balance = options.startingBalance ?? 1250;
    this.reshuffle();
    this.current = this.draw();
  }

  snapshot(): { balance: number; current: Card } {
    return { balance: round2(this.balance), current: this.current };
  }

  deposit(amount: number): number {
    if (amount > 0) this.balance += amount;
    return round2(this.balance);
  }

  settle(stakes: Record<string, number>): Promise<SettleResult> {
    return new Promise((resolve) => {
      window.setTimeout(() => {
        const prev = this.current;
        const card = this.draw();

        const results: Record<string, BetOutcome> = {};
        let totalStake = 0;
        let totalReturn = 0;

        for (const [betId, stake] of Object.entries(stakes)) {
          if (stake <= 0) continue;
          const bet = getBet(betId);
          if (!bet) continue;
          totalStake += stake;
          const outcome = bet.resolve(card, prev);
          results[betId] = outcome;
          if (outcome === 'win') totalReturn += stake * (1 + bet.payout);
          else if (outcome === 'push') totalReturn += stake;
        }

        this.balance = this.balance - totalStake + totalReturn;
        this.current = card; // revealed card becomes the reference for the next round

        resolve({
          prev,
          card,
          results,
          totalStake: round2(totalStake),
          totalReturn: round2(totalReturn),
          balance: round2(this.balance),
        });
      }, this.latency);
    });
  }

  private draw(): Card {
    if (this.deck.length === 0) this.reshuffle();
    return this.deck.pop() as Card;
  }

  private reshuffle(): void {
    this.deck = shuffle(buildDeck(), this.rng);
  }
}

function round2(value: number): number {
  return Math.round(value * 100) / 100;
}

export function createMockOracleConnection(options?: MockOptions): OracleConnection {
  return new MockOracleConnection(options);
}
