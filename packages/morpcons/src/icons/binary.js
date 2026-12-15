/** @mc-source  Binary: idle ↔ streaming — every bit flips (0 squeezes into 1, 1 swells into 0) and the bits flicker while streaming. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { rect } from '../shapes.js';

const f = (n) => Math.round(n * 1000) / 1000;
// A digit: a stadium for 0, a zero-width stadium plus a flag stroke for 1. The 0's flag
// collapses onto its top edge, where it disappears into the outline.
const zero = (x, y) => `${rect(x - 2.25, y - 3, 4.5, 6, 2.25)} M ${f(x)} ${f(y - 3)} L ${f(x)} ${f(y - 3)}`;
const one = (x, y) => `${rect(x, y - 3, 0, 6, 0)} M ${f(x - 1.75)} ${f(y - 1.5)} L ${f(x)} ${f(y - 3)}`;
const bit = (x, y, startsOne) => ({
  d: startsOne ? one(x, y) : zero(x, y),
  streaming: { d: startsOne ? zero(x, y) : one(x, y) },
});

export default registerMorpCon(defineMorpCon({
  name: 'binary',
  title: 'Binary',
  category: 'developer',
  tier: 'paid',
  tags: ['binary', 'bits', 'data', 'machine code', 'digital', 'bytes'],
  states: ['idle', 'streaming'],
  duration: 520,
  parts: {
    tl: bit(8.5, 7.5, true),
    tr: bit(15.5, 7.5, false),
    bl: bit(8.5, 16.5, false),
    br: bit(15.5, 16.5, true),
  },
  loops: {
    streaming: (t) => {
      const w = (ph) => ({ opacity: 0.6 + 0.4 * Math.cos(((t / 1400) - ph) * Math.PI * 2) });
      return { tl: w(0), tr: w(0.25), br: w(0.5), bl: w(0.75) };
    },
  },
  transitions: {
    'idle>streaming': { tl: { span: 0.7 }, tr: { delay: 0.1, span: 0.7 }, bl: { delay: 0.2, span: 0.7 }, br: { delay: 0.3, span: 0.7 } },
    'streaming>idle': { tl: { span: 0.7 }, tr: { delay: 0.1, span: 0.7 }, bl: { delay: 0.2, span: 0.7 }, br: { delay: 0.3, span: 0.7 } },
  },
}));
