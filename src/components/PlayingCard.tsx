import { cardLabel, isRed, SUIT_GLYPH } from '@/lib/deck';
import type { Card } from '@/types/oracle';

type Size = 'sm' | 'md' | 'lg';

interface PlayingCardProps {
  card: Card | null;
  /** Show the back (and flip to the face when this turns false). */
  faceDown?: boolean;
  dealIn?: boolean;
  size?: Size;
  className?: string;
}

const SIZES: Record<Size, string> = {
  sm: 'w-10 h-14',
  md: 'w-24 h-36',
  lg: 'w-40 h-60 sm:w-44 sm:h-64',
};

const CORNER: Record<Size, string> = {
  sm: 'text-[10px]',
  md: 'text-base',
  lg: 'text-xl',
};

const CENTER: Record<Size, string> = {
  sm: 'text-lg',
  md: 'text-4xl',
  lg: 'text-7xl',
};

const BACK_MARK: Record<Size, string> = {
  sm: 'text-[10px]',
  md: 'text-sm',
  lg: 'text-lg',
};

export function PlayingCard({
  card,
  faceDown = false,
  dealIn = false,
  size = 'md',
  className = '',
}: PlayingCardProps) {
  const showFace = card !== null && !faceDown;
  const label = card ? cardLabel(card) : faceDown ? 'Face-down card' : 'Empty card slot';

  return (
    <div
      role="img"
      aria-label={label}
      className={`${SIZES[size]} shrink-0 [perspective:1000px] ${dealIn ? 'animate-deal-in' : ''} ${className}`}
    >
      <div
        className={`relative h-full w-full rounded-xl transition-transform duration-500 ease-[cubic-bezier(0.2,0.8,0.2,1)] [transform-style:preserve-3d] ${
          showFace ? '[transform:rotateY(0deg)]' : '[transform:rotateY(180deg)]'
        }`}
      >
        {/* Front (face) */}
        <div className="absolute inset-0 [backface-visibility:hidden]">
          {card ? <CardFace card={card} size={size} /> : <CardEmpty />}
        </div>
        {/* Back */}
        <div className="absolute inset-0 [transform:rotateY(180deg)] [backface-visibility:hidden]">
          <CardBack size={size} />
        </div>
      </div>
    </div>
  );
}

function CardFace({ card, size }: { card: Card; size: Size }) {
  const red = isRed(card.suit);
  const ink = red ? 'text-suit-red' : 'text-suit-black';
  const glyph = SUIT_GLYPH[card.suit];

  return (
    <div className="linen-texture flex h-full w-full flex-col justify-between overflow-hidden rounded-xl border border-black/10 bg-white p-2 shadow-card">
      <div className={`flex flex-col leading-none ${ink} ${CORNER[size]}`}>
        <span className="font-bold">{card.rank}</span>
        <span className="leading-none">{glyph}</span>
      </div>
      <span className={`text-center ${CENTER[size]} leading-none ${ink}`}>{glyph}</span>
      <div className={`flex rotate-180 flex-col leading-none ${ink} ${CORNER[size]}`}>
        <span className="font-bold">{card.rank}</span>
        <span className="leading-none">{glyph}</span>
      </div>
    </div>
  );
}

function CardBack({ size }: { size: Size }) {
  return (
    <div className="h-full w-full overflow-hidden rounded-xl border border-primary/25 bg-gradient-to-br from-surface-container-high to-surface-container-lowest p-1.5 shadow-card">
      <div className="flex h-full w-full items-center justify-center rounded-lg border border-primary/25 bg-[repeating-linear-gradient(45deg,transparent,transparent_5px,rgba(78,222,163,0.12)_5px,rgba(78,222,163,0.12)_7px)]">
        <span className={`font-mono tracking-widest text-primary/70 ${BACK_MARK[size]}`}>CO</span>
      </div>
    </div>
  );
}

function CardEmpty() {
  return (
    <div className="flex h-full w-full items-center justify-center rounded-xl border-2 border-dashed border-white/15 bg-white/[0.02]">
      <span className="font-mono text-2xl text-white/20">?</span>
    </div>
  );
}
