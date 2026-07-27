export type Suit = 'hearts' | 'diamonds' | 'clubs' | 'spades';

export type Rank =
  | 'A'
  | '2'
  | '3'
  | '4'
  | '5'
  | '6'
  | '7'
  | '8'
  | '9'
  | '10'
  | 'J'
  | 'Q'
  | 'K';

export interface Card {
  rank: Rank;
  suit: Suit;
}

/** Round lifecycle. */
export type GamePhase = 'betting' | 'revealing' | 'result';

/** Per-bet settlement outcome. */
export type BetOutcome = 'win' | 'lose' | 'push';
