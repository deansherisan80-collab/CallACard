import type { ReactNode } from 'react';
import { useUiStore, type ModalId } from '@/store/useUiStore';
import { useOracleStore } from '@/store/useOracleStore';
import { getBet } from '@/lib/bets';
import { isRed, SUIT_GLYPH } from '@/lib/deck';
import { formatMoney } from '@/lib/format';
import { Modal } from './Modal';
import { Icon } from './Icon';

/** Renders the panel matching the active menu selection. */
export function ModalHost() {
  const activeModal = useUiStore((s) => s.activeModal);
  if (!activeModal) return null;

  switch (activeModal) {
    case 'rules':
      return <RulesModal />;
    case 'fair':
      return <FairModal />;
    case 'history':
      return <HistoryModal />;
    case 'bets':
      return <BetsModal />;
    case 'responsible':
      return <ResponsibleModal />;
    case 'support':
      return <SupportModal />;
    case 'profile':
      return <ProfileModal />;
    default:
      return null;
  }
}

/* ---------- shared bits ---------- */

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="mb-4">
      <p className="mb-2 font-mono text-[10px] uppercase tracking-widest text-on-surface-variant">
        {title}
      </p>
      {children}
    </div>
  );
}

function Row({ label, value, note }: { label: string; value: string; note?: string }) {
  return (
    <div className="flex items-center justify-between border-b border-white/5 py-2 last:border-0">
      <span className="text-sm text-on-surface">
        {label}
        {note && <span className="ml-2 text-xs text-on-surface-variant">({note})</span>}
      </span>
      <span className="font-mono text-sm text-secondary">{value}</span>
    </div>
  );
}

function LinkButton({ id, icon, label }: { id: ModalId; icon: string; label: string }) {
  const open = useUiStore((s) => s.open);
  return (
    <button
      type="button"
      onClick={() => open(id)}
      className="flex w-full items-center gap-3 rounded-lg border border-white/5 bg-surface-container-highest/60 p-3 text-left transition hover:bg-white/5 active:scale-[0.98]"
    >
      <Icon name={icon} className="text-primary" />
      <span className="flex-1 text-sm text-on-surface">{label}</span>
      <Icon name="chevron_right" className="text-on-surface-variant" />
    </button>
  );
}

/* ---------- Rules ---------- */

const RULE_ROWS: { label: string; pay: string; note?: string }[] = [
  { label: 'Colour — Red / Black', pay: '1:1' },
  { label: 'Suit — ♥ ♦ ♣ ♠', pay: '3:1' },
  { label: 'High (8–K) / Low (A–6)', pay: '1:1', note: '7 pushes' },
  { label: 'Even / Odd', pay: '1:1' },
  { label: 'Face (J/Q/K)', pay: '3:1' },
  { label: 'Royal (A/J/Q/K)', pay: '2:1' },
  { label: 'Number (2–10)', pay: '0.4:1' },
  { label: 'Higher / Lower vs current', pay: '1:1', note: 'tie pushes' },
  { label: 'Pair — matches current rank', pay: '12:1' },
  { label: 'Lucky 7', pay: '10:1' },
  { label: 'Prime (2,3,5,7,J,K)', pay: '2.5:1' },
  { label: 'Exact Rank (A–K)', pay: '12:1' },
];

function RulesModal() {
  return (
    <Modal title="Game Rules" icon="rule">
      <p className="mb-4 text-sm text-on-surface-variant">
        A card is shown. Choose a chip, tap any bets you like, then the next card is revealed on the
        countdown — or hit <span className="text-primary">Reveal</span> early. Every bet settles
        independently, so you can back several outcomes at once.
      </p>
      <Section title="Bets & Payouts">
        <div>
          {RULE_ROWS.map((row) => (
            <Row key={row.label} label={row.label} value={row.pay} note={row.note} />
          ))}
        </div>
      </Section>
      <p className="text-xs text-on-surface-variant">
        Aces are low (value 1). A push returns your stake.
      </p>
    </Modal>
  );
}

/* ---------- Provably Fair ---------- */

function FairModal() {
  return (
    <Modal title="Provably Fair" icon="verified_user">
      <div className="space-y-3 text-sm text-on-surface-variant">
        <p>
          Card Oracle is built display-only: the shuffle and every drawn card are decided by the game
          server behind a sealed connection. The client cannot see the deck order or influence a
          result — it only renders what the server reports.
        </p>
        <p>
          In a production build the server uses a certified RNG with per-round seeds you can verify
          after the fact. This demo stands in with a deterministic, seeded shuffle so runs are
          reproducible.
        </p>
        <div className="rounded-lg border border-primary/20 bg-primary/5 p-3 font-mono text-xs text-primary">
          outcome = serverRNG(seed, roundId) → sealed before your bets settle
        </div>
      </div>
    </Modal>
  );
}

/* ---------- History / Results / Transactions ---------- */

function HistoryModal() {
  const history = useOracleStore((s) => s.history);
  const net = history.reduce((sum, h) => sum + h.net, 0);

  return (
    <Modal title="Results" icon="analytics">
      <Section title="Session">
        <Row label="Rounds played" value={String(history.length)} />
        <Row label="Net result" value={`${net >= 0 ? '+' : ''}${formatMoney(net)}`} />
      </Section>
      <Section title="Recent Rounds">
        {history.length === 0 ? (
          <p className="py-4 text-center text-sm text-on-surface-variant">No rounds played yet.</p>
        ) : (
          <ul className="space-y-1.5">
            {history.map((entry) => {
              const red = isRed(entry.card.suit);
              const tone =
                entry.net > 0 ? 'text-primary' : entry.net < 0 ? 'text-error' : 'text-on-surface-variant';
              return (
                <li
                  key={entry.id}
                  className="flex items-center justify-between rounded-lg border border-white/5 bg-surface-container-highest/50 px-3 py-2"
                >
                  <span className="flex items-center gap-2">
                    <span className="flex h-8 w-6 flex-col items-center justify-center rounded bg-white text-xs font-bold leading-none">
                      <span className={red ? 'text-suit-red' : 'text-suit-black'}>{entry.card.rank}</span>
                      <span className={red ? 'text-suit-red' : 'text-suit-black'}>
                        {SUIT_GLYPH[entry.card.suit]}
                      </span>
                    </span>
                    <span className="text-sm text-on-surface">Revealed {entry.card.rank}</span>
                  </span>
                  <span className={`font-mono text-sm ${tone}`}>
                    {entry.net > 0 ? '+' : ''}
                    {formatMoney(entry.net)}
                  </span>
                </li>
              );
            })}
          </ul>
        )}
      </Section>
    </Modal>
  );
}

/* ---------- Active Bets ---------- */

function BetsModal() {
  const stakes = useOracleStore((s) => s.stakes);
  const entries = Object.entries(stakes).filter(([, amount]) => amount > 0);
  const totalStake = entries.reduce((sum, [, amount]) => sum + amount, 0);
  const totalPotential = entries.reduce((sum, [id, amount]) => {
    const bet = getBet(id);
    return sum + (bet ? amount * (1 + bet.payout) : 0);
  }, 0);

  return (
    <Modal title="Active Bets" icon="payments">
      {entries.length === 0 ? (
        <p className="py-4 text-center text-sm text-on-surface-variant">
          No active bets this round. Pick a chip and tap the board to place one.
        </p>
      ) : (
        <>
          <ul className="mb-4 space-y-1.5">
            {entries.map(([id, amount]) => {
              const bet = getBet(id);
              const potential = bet ? amount * (1 + bet.payout) : 0;
              return (
                <li
                  key={id}
                  className="flex items-center justify-between rounded-lg border border-white/5 bg-surface-container-highest/50 px-3 py-2"
                >
                  <span className="text-sm text-on-surface">
                    {bet?.label ?? id}
                    <span className="ml-2 font-mono text-xs text-on-surface-variant">
                      {bet?.payoutLabel}
                    </span>
                  </span>
                  <span className="text-right">
                    <span className="block font-mono text-sm text-on-surface">{formatMoney(amount)}</span>
                    <span className="block font-mono text-[11px] text-secondary">
                      → {formatMoney(potential)}
                    </span>
                  </span>
                </li>
              );
            })}
          </ul>
          <div className="flex items-center justify-between rounded-lg border border-primary/20 bg-primary/5 px-3 py-2.5">
            <span className="font-mono text-xs uppercase tracking-widest text-on-surface-variant">
              Staked / Potential
            </span>
            <span className="font-mono text-sm text-primary">
              {formatMoney(totalStake)} → {formatMoney(totalPotential)}
            </span>
          </div>
        </>
      )}
    </Modal>
  );
}

/* ---------- Responsible Gaming ---------- */

function ResponsibleModal() {
  const paused = useOracleStore((s) => s.paused);
  const togglePause = useOracleStore((s) => s.togglePause);

  return (
    <Modal title="Responsible Gaming" icon="health_and_safety">
      <div className="mb-4 space-y-3 text-sm text-on-surface-variant">
        <p>Play for entertainment, set limits, and never chase losses. Take breaks often.</p>
        <ul className="list-inside list-disc space-y-1">
          <li>Only stake what you can afford to lose.</li>
          <li>Set a time and budget before you start.</li>
          <li>The odds always favour the house over time.</li>
        </ul>
      </div>

      <button
        type="button"
        onClick={togglePause}
        aria-pressed={paused}
        className={`flex w-full items-center justify-between rounded-xl border p-3 transition ${
          paused
            ? 'border-secondary/40 bg-secondary/10 text-secondary'
            : 'border-white/10 bg-surface-container-highest/60 text-on-surface hover:bg-white/5'
        }`}
      >
        <span className="flex items-center gap-2 text-sm font-semibold">
          <Icon name={paused ? 'play_circle' : 'pause_circle'} />
          {paused ? 'Auto-draw paused — resume' : 'Take a break — pause auto-draw'}
        </span>
        <span
          className={`relative h-6 w-11 rounded-full transition ${paused ? 'bg-secondary/40' : 'bg-white/10'}`}
        >
          <span
            className={`absolute top-0.5 h-5 w-5 rounded-full bg-white transition-all ${paused ? 'left-[22px]' : 'left-0.5'}`}
          />
        </span>
      </button>

      <p className="mt-4 text-xs text-on-surface-variant">
        Need help? Contact a support line in your region, or open Support from the menu.
      </p>
    </Modal>
  );
}

/* ---------- Support ---------- */

const FAQ: { q: string; a: string }[] = [
  {
    q: 'How do rounds work?',
    a: 'A card is shown, you stake chips on any outcomes, then the next card is revealed on the countdown or when you press Reveal.',
  },
  {
    q: 'Can I place multiple bets?',
    a: 'Yes — back as many outcomes as you like each round. Each one settles independently.',
  },
  {
    q: 'What is a push?',
    a: 'Your stake is returned. High/Low push on a 7; Higher/Lower push on a tie.',
  },
  {
    q: 'Are the draws fair?',
    a: 'The card is decided by the server, never the client. See Provably Fair for details.',
  },
];

function SupportModal() {
  return (
    <Modal title="Support" icon="help_outline">
      <Section title="FAQ">
        <div className="space-y-3">
          {FAQ.map((item) => (
            <div key={item.q}>
              <p className="text-sm font-semibold text-on-surface">{item.q}</p>
              <p className="text-sm text-on-surface-variant">{item.a}</p>
            </div>
          ))}
        </div>
      </Section>
      <a
        href="mailto:support@cardoracle.example"
        className="flex w-full items-center justify-center gap-2 rounded-xl border border-primary/30 bg-primary/10 py-3 text-sm font-semibold text-primary transition hover:bg-primary/15"
      >
        <Icon name="mail" />
        Email Support
      </a>
    </Modal>
  );
}

/* ---------- Profile (mobile hub) ---------- */

function ProfileModal() {
  const balance = useOracleStore((s) => s.balance);
  const history = useOracleStore((s) => s.history);
  const paused = useOracleStore((s) => s.paused);
  const addFunds = useOracleStore((s) => s.addFunds);
  const togglePause = useOracleStore((s) => s.togglePause);
  const net = history.reduce((sum, h) => sum + h.net, 0);

  return (
    <Modal title="Profile" icon="account_circle">
      <div className="mb-4 flex items-center gap-3">
        <span className="flex h-12 w-12 items-center justify-center rounded-xl border border-primary/30 bg-primary/15">
          <Icon name="stars" className="text-primary" filled />
        </span>
        <div>
          <p className="font-bold text-primary">Elite Member</p>
          <p className="font-mono text-xs text-on-surface-variant">VIP Level 4</p>
        </div>
      </div>

      <div className="mb-4 grid grid-cols-3 gap-2">
        <Stat label="Balance" value={formatMoney(balance)} />
        <Stat label="Rounds" value={String(history.length)} />
        <Stat label="Net" value={`${net >= 0 ? '+' : ''}${formatMoney(net)}`} />
      </div>

      <div className="mb-4 grid grid-cols-2 gap-2">
        <button
          type="button"
          onClick={() => addFunds(500)}
          className="flex items-center justify-center gap-2 rounded-xl bg-primary-container py-3 text-sm font-bold text-on-primary-container transition active:scale-95"
        >
          <Icon name="add_card" />
          Add $500
        </button>
        <button
          type="button"
          onClick={togglePause}
          className="flex items-center justify-center gap-2 rounded-xl border border-white/10 bg-surface-container-highest/60 py-3 text-sm font-semibold text-on-surface transition hover:bg-white/5 active:scale-95"
        >
          <Icon name={paused ? 'play_circle' : 'pause_circle'} />
          {paused ? 'Resume' : 'Pause'}
        </button>
      </div>

      <Section title="Menu">
        <div className="space-y-2">
          <LinkButton id="rules" icon="rule" label="Game Rules" />
          <LinkButton id="fair" icon="verified_user" label="Provably Fair" />
          <LinkButton id="history" icon="analytics" label="Results & History" />
          <LinkButton id="responsible" icon="health_and_safety" label="Responsible Gaming" />
          <LinkButton id="support" icon="help_outline" label="Support" />
        </div>
      </Section>
    </Modal>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl border border-white/5 bg-surface-container-highest/50 p-2.5 text-center">
      <p className="font-mono text-[9px] uppercase tracking-widest text-on-surface-variant">{label}</p>
      <p className="font-mono text-sm text-primary">{value}</p>
    </div>
  );
}
