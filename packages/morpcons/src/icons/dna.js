/** @mc-source  DNA: idle ↔ spinning — the helix twists a third of a turn, rungs swing edge-on, then shimmer down the strand. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { blob, line } from '../shapes.js';

const A = 5; // helix radius
const P = 19; // one full turn over the height
const xAt = (y, phase) => A * Math.cos((2 * Math.PI * (y - 12)) / P + phase);
const ys = Array.from({ length: 13 }, (_, i) => 2.5 + (i * 19) / 12);
const strand = (sign, phase) => blob(ys.map((y) => [12 + sign * xAt(y, phase), y]), { closed: false });
const rung = (y, phase) => {
  const dx = xAt(y, phase);
  return line(12 - dx, y, 12 + dx, y);
};

const TWIST = Math.PI / 3;
const rungYs = [4, 10.5, 13.5, 20];
const rungs = {};
rungYs.forEach((y, i) => {
  rungs[`r${i}`] = { d: rung(y, 0), spinning: { d: rung(y, TWIST) } };
});

export default registerMorpCon(defineMorpCon({
  name: 'dna',
  title: 'DNA',
  category: 'health',
  tier: 'free',
  tags: ['dna', 'gene', 'genetics', 'helix', 'biology'],
  states: ['idle', 'spinning'],
  duration: 620,
  parts: {
    a: { d: strand(1, 0), spinning: { d: strand(1, TWIST) } },
    b: { d: strand(-1, 0), spinning: { d: strand(-1, TWIST) } },
    ...rungs,
  },
  loops: {
    // a soft highlight runs down the rungs, as if the helix keeps turning
    spinning: (t) =>
      Object.fromEntries(rungYs.map((_, i) => [`r${i}`, { opacity: 0.55 + 0.45 * (0.5 + 0.5 * Math.cos(((t / 1100) - i * 0.22) * Math.PI * 2)) }])),
  },
  timing: Object.fromEntries(['a', 'b', ...Object.keys(rungs)].map((k) => [k, { ease: 'inOut' }])),
  transitions: {
    'idle>spinning': Object.fromEntries(Object.keys(rungs).map((k, i) => [k, { delay: i * 0.05, span: 0.85 }])),
    'spinning>idle': Object.fromEntries(Object.keys(rungs).map((k, i) => [k, { delay: (3 - i) * 0.05, span: 0.85 }])),
  },
}));
