# Design notes

The design came from looking at real, shipped interfaces first, not from memory.
Screenshots are in `design/refs/`; the extracted tokens are in `design/style.json`.

## What I took from each reference

**01 / 02 — linear.app (desktop + mobile)**
- Canvas is near-black, not grey. Surfaces separate with a 1px hairline, never with a shadow.
- One saturated colour is reserved for the single primary action; everything else is white or grey.
- Display type is tight and large, secondary text is a step quieter and never competes.
- The mobile layout keeps the same rhythm at 390px: one column, big top space, nothing side by side.

**03 — stripe.com (desktop)**
- The headline owns the screen: ~56px, tight leading, one idea per line.
- Vertical rhythm is huge between blocks (64-96px), tiny inside a block (4-12px).
- A single solid accent button, no gradient, no border radius theatre.

**04 — wise.com (desktop)**
- One dominant accent per surface, and the primary action sits directly under the headline.
- Heavy display weight for the message, light weight for the supporting line.

## What that became for Aman

- Background `#0A0B0D`, hairline `rgba(255,255,255,0.08)`, no shadows, no gradients.
- One accent (`#7B8CFF`) and it only appears in the primary action. The only other colour on
  the screen is the verdict colour, because colour should carry meaning, not decoration.
- The score is the hero: 56-84px, tabular numerals, colour of the verdict, nothing else near it.
- Signals are hairline rows, not cards: name, the plain-language reason, the weight at the edge.
- Mobile first: 20px gutters, single column, the input row is the only horizontal element.
- Motion is limited to a 520ms score count-up and a 40ms stagger on rows; both disappear under
  `prefers-reduced-motion`.

## Live captures

- `05-live-landing.png` — the landing page at 1440px.
- `06-live-result-desktop.png` — a real scan (paypal.com/signin, score 8) at 1440px.
- `07-live-result-mobile.png` — a real scan typed and submitted in the browser (bit.ly link, score 18) at 390px.
