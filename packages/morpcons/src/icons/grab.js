/** @mc-source  Grab: open ↔ grabbing — the fingers curl down one by one and the thumb tucks in to a fist. */
import { defineMorpCon, registerMorpCon } from '../core.js';

// Lucide-style hand, scaled by S about the centre so the palm stays inside the safe area.
const S = 0.9;
const p = (x, y) => `${Math.round((12 + (x - 12) * S) * 1000) / 1000} ${Math.round((12 + (y - 12) * S) * 1000) / 1000}`;
const r = (v) => Math.round(v * S * 1000) / 1000;

// One finger: right edge up to `top`, round cap across to x - 4, left edge down to `left`.
const finger = (x, base, top, left) => `M ${p(x, base)} L ${p(x, top)} A ${r(2)} ${r(2)} 0 0 0 ${p(x - 4, top)} L ${p(x - 4, left)}`;

// Little finger + palm + thumb as one stroke (same commands in both states).
const palm = (pk, bl, thumb) =>
  `M ${p(18, pk)} A ${r(2)} ${r(2)} 0 0 1 ${p(22, pk)} L ${p(22, 14)} A ${r(8)} ${r(8)} 0 0 1 ${p(14, 22)} ` +
  `L ${p(bl[0], 22)} C ${p(...bl.slice(1, 3))} ${p(...bl.slice(3, 5))} ${p(...bl.slice(5, 7))} ` +
  `L ${p(...thumb[0])} A ${r(2)} ${r(2)} 0 0 1 ${p(...thumb[1])} L ${p(...thumb[2])}`;

const openPalm = palm(8, [12, 9.2, 22, 7.5, 21.14, 6.01, 19.66], [[2.41, 16.06], [5.24, 13.24], [7, 15]]);
const fistPalm = palm(11, [10, 5.58, 22, 2, 18.42, 2, 14], [[2, 14], [6, 14], [6, 14]]);

export default registerMorpCon(defineMorpCon({
  name: 'grab',
  title: 'Grab',
  category: 'cursors',
  tier: 'free',
  tags: ['grab', 'grabbing', 'hand', 'hold', 'drag', 'pick up'],
  states: ['open', 'grabbing'],
  duration: 520,
  parts: {
    ring: { d: finger(18, 11, 6, 6), grabbing: { d: finger(18, 11.5, 9, 10.4) } },
    middle: { d: finger(14, 10, 4, 6), grabbing: { d: finger(14, 10, 8, 10) } },
    index: { d: finger(10, 10.5, 6, 14), grabbing: { d: finger(10, 9.9, 9, 14) } },
    palm: { d: openPalm, grabbing: { d: fistPalm } },
  },
  transitions: {
    'open>grabbing': {
      index: { span: 0.6, ease: 'out' },
      middle: { delay: 0.08, span: 0.6, ease: 'out' },
      ring: { delay: 0.16, span: 0.6, ease: 'out' },
      palm: { delay: 0.1, span: 0.7, ease: 'out', pop: 0.04 },
    },
    'grabbing>open': {
      ring: { span: 0.6, ease: 'outBack' },
      middle: { delay: 0.08, span: 0.6, ease: 'outBack' },
      index: { delay: 0.16, span: 0.6, ease: 'outBack' },
      palm: { span: 0.7 },
    },
  },
}));
