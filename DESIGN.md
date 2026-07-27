# Design System: Card Oracle

**Project ID:** _(local build — no Stitch project id)_

A "source of truth" for prompting Stitch (or any generator) so new screens match
the Card Oracle language. Descriptions are semantic; exact hex codes follow in
parentheses.

## 1. Visual Theme & Atmosphere

Card Oracle feels like a **private high-stakes lounge rendered in glass and
obsidian**. The mood is dark, focused and premium: a near-black blue-obsidian
canvas (#10131a) lit by a soft emerald spotlight from above, with frosted-glass
panels floating over it. Density is moderate — the felt/draw area breathes at the
center while the betting board packs many options into tidy grouped cards.
Motion is subtle and confident (gentle deal-ins, a pulsing emerald call-to-action,
a linear countdown), never flashy. The overall read is "fintech-grade casino":
data-driven, calm, and expensive.

## 2. Color Palette & Roles

- **Obsidian Base (#10131a)** — the app background and table canvas; every other
  surface stacks on top of it.
- **Deep Well (#0b0e14)** — the darkest container, used for the bottom nav and
  recessed trays.
- **Slate Layers (#191c22 → #1d2026 → #272a31 → #32353c)** — an ascending ladder
  of container surfaces for panels, cards and raised controls.
- **Emerald Mint / Primary (#4edea3)** — the signature accent: brand mark, active
  states, winning highlights, key numbers. Its stronger sibling **Emerald
  (#10b981)** fills the primary "Reveal / Place Bet" button.
- **On-Primary Ink (#00422b)** — dark green text sitting on emerald fills for
  maximum contrast.
- **Amber Gold / Secondary (#ffb95f)** — the "time & value" accent: countdown
  ring/bar and potential-win figures.
- **Signal Red (#e0473f)** — hearts/diamonds pips and the "Red" colour bet; also
  the urgent countdown tint under 3 seconds.
- **Cloud Text (#e1e2eb)** — primary body/heading text on dark surfaces.
- **Muted Sage (#bbcabf)** — secondary text, labels and captions.
- **Hairline Outline (rgba(255,255,255,0.05–0.10))** — near-invisible borders that
  define glass edges without weight.

## 3. Typography Rules

Two families do all the work:

- **Inter** — everything expressive: the tracking-tight display wordmark
  ("CARD ORACLE"), headings, button labels and body copy. Weights run 400 → 800;
  headings favour 700–800.
- **Space Mono** — all **data**: balances, stakes, payouts, countdown, chip
  values and tiny uppercase labels. Its monospace figures make numbers feel like
  a live ticker. Labels are small (10–14px), UPPERCASE, with wide letter-spacing
  (~0.05em) for a control-panel feel.

## 4. Component Stylings

- **Buttons (bet slots):** Gently rounded rectangles (rounded-lg, ~8px) on a
  translucent slate fill with a hairline border. Resting state is quiet; a placed
  bet gains an emerald ring and a small emerald chip badge; a win gains an emerald
  glow ring; a loss fades to ~40% opacity. Press feedback is a quick 95% scale.
- **Primary action:** A solid emerald pill-ish rounded-xl button with a soft
  emerald glow and a slow "breathing" pulse, using dark ink text.
- **Chips:** Perfectly circular, colour-coded by denomination with a thick ring;
  the selected chip lifts, enlarges and gains an emerald halo.
- **Cards/Containers:** Frosted **glass panels** — translucent slate
  (rgba(29,32,38,0.6)) with a 12px backdrop blur and a 1px hairline border,
  corners generously rounded (rounded-xl). Elevation reads as deep, soft,
  high-contrast drop shadows rather than hard edges.
- **Playing cards:** Bright near-white faces with a faint linen texture, sharply
  rounded (rounded-xl), corner rank+suit indices and a large centred pip; red or
  obsidian ink by suit; heavy ambient shadow so they float above the felt.
- **Inputs/labels:** Minimal — most interaction is tap-to-stake, so forms are
  replaced by chips and slots. Captions are mono, uppercase, muted sage.

## 5. Layout Principles

- **Mobile-first, thumb-anchored:** a fixed top app bar, a centered draw area, a
  scrollable betting board, and a fixed bottom dock (chip tray + reveal) sitting
  just above a 4-item bottom navigation. Generous bottom padding reserves space
  for the dock and the home-indicator safe area.
- **Desktop table:** a persistent left side-rail (VIP status, links, balance,
  recent draws) beside a centered "table canvas" that stacks the draw area, the
  four-column betting board, and an in-flow control tray. Content is capped
  (~max-w-5xl) and centered so the felt stays the focal point.
- **Rhythm:** consistent 12–16px gutters, grouped bets in equal glass panels, and
  a clear visual hierarchy — the cards and the emerald Reveal button are always
  the highest-contrast elements on screen.
