import type { BetOutcome, Card } from '@/types/oracle';

/**
 * The boundary between the display-only client and the game server.
 *
 * REGULATED-BUILD RULE: the shuffle, the drawn card, and settlement are decided
 * BEHIND this interface (a certified RNG in production). The client never
 * decides a card or a result — it only renders the returned snapshot.
 * Swap the mock for a real SignalR/REST adapter implementing this interface.
 */

export interface SettleResult {
  /** The card the round was played against. */
  prev: Card;
  /** The revealed card. */
  card: Card;
  /** Per-bet outcome, keyed by bet id. */
  results: Record<string, BetOutcome>;
  /** Total amount staked this round. */
  totalStake: number;
  /** Total amount returned (winnings + pushes refunded). */
  totalReturn: number;
  /** Authoritative balance after settlement. */
  balance: number;
}

export interface OracleConnection {
  /** Current authoritative balance and reference card. */
  snapshot(): { balance: number; current: Card };
  /** Reveal the next card and settle the supplied stakes. */
  settle(stakes: Record<string, number>): Promise<SettleResult>;
  /** Credit the account (demo top-up). Returns the new authoritative balance. */
  deposit(amount: number): number;
}
