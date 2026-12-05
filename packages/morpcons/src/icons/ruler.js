/** @mc-source  Ruler: idle ↔ measuring — the tick marks slide half a step along the edge in a ripple, then a pulse keeps running down them. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, rect } from '../shapes.js';

// Drawn flat, then tilted -45° around the centre with `rotate`.
const TILT = -45;
const STEP = 3.5;
const X0 = 5.5; // first tick
const N = 4;
const tickLen = (i) => (i % 2 ? 2 : 3.2);

const ticks = {};
for (let i = 0; i < N; i++) {
  const x = X0 + i * STEP;
  ticks[`t${i}`] = {
    d: line(x, 9, x, 9 + tickLen(i)),
    rotate: TILT,
    // measuring: each tick slides half a step along the edge and swaps length
    measuring: { d: line(x + STEP / 2, 9, x + STEP / 2, 9 + tickLen(i + 1)), rotate: TILT },
  };
}
const names = Object.keys(ticks);

export default registerMorpCon(defineMorpCon({
  name: 'ruler',
  title: 'Ruler',
  category: 'workshop',
  tier: 'free',
  tags: ['ruler', 'measure', 'length', 'scale'],
  states: ['idle', 'measuring'],
  duration: 480,
  parts: {
    body: { d: rect(2.5, 9, 19, 6, 1.5), rotate: TILT, measuring: { rotate: TILT } },
    ...ticks,
  },
  loops: {
    // a pulse runs down the ticks
    measuring: (t) => Object.fromEntries(names.map((k, i) => [k, { opacity: 0.6 + 0.4 * Math.cos(t / 180 - i * 1.1) }])),
  },
  transitions: {
    'idle>measuring': Object.fromEntries(names.map((k, i) => [k, { delay: i * 0.08, span: 0.76, ease: 'outBack' }])),
    'measuring>idle': Object.fromEntries(names.map((k, i) => [k, { delay: (N - 1 - i) * 0.08, span: 0.76, ease: 'outBack' }])),
  },
}));
