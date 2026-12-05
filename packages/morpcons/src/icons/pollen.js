/** @mc-source  Pollen Count: low ↔ high — the few grains beside the flower multiply into a drifting cloud. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { blob, circle, line, polar } from '../shapes.js';

const FC = [8.5, 9];
const petals = blob(Array.from({ length: 10 }, (_, i) => {
  const [x, y] = polar(FC[0], FC[1], i % 2 ? 2.6 : 5.2, -90 + i * 36);
  return i % 2 ? [x, y, 0] : [x, y];
}));
const dot = (x, y, r = 0.8) => circle(x, y, r);
// grain positions: low (3 grains) → high (6 grains)
const G = [
  { lo: [16, 6], hi: [15.5, 4] },
  { lo: [18.5, 10], hi: [19.5, 7] },
  { lo: [16, 14], hi: [16.5, 11] },
  { lo: [17.5, 7], hi: [20, 3], late: true },
  { lo: [19, 13], hi: [20, 14], late: true },
  { lo: [15, 10], hi: [15, 16.5], late: true },
];
const grains = {};
G.forEach((g, i) => {
  grains[`g${i}`] = g.late
    ? { d: dot(...g.lo, 0.2), fill: 1, opacity: 0, high: { d: dot(...g.hi), opacity: 1 } }
    : { d: dot(...g.lo), fill: 1, high: { d: dot(...g.hi) } };
});
const gk = Object.keys(grains);

export default registerMorpCon(defineMorpCon({
  name: 'pollen',
  title: 'Pollen Count',
  category: 'sky',
  tier: 'paid',
  tags: ['pollen', 'allergy', 'hayfever', 'spring', 'count'],
  states: ['low', 'high'],
  duration: 620,
  parts: {
    petals: { d: petals },
    centre: { d: circle(FC[0], FC[1], 1), fill: 1 },
    stem: { d: line(8.5, 14.5, 8.5, 21.5) },
    leaf: { d: 'M 8.5 19 C 9 16.8 10.6 16 12.5 16 C 12.3 18 10.8 19 8.5 19 Z' },
    ...grains,
  },
  transitions: {
    'low>high': Object.fromEntries(gk.map((k, i) => [k, { delay: i * 0.08, span: 0.6, ease: 'outBack' }])),
    'high>low': Object.fromEntries(gk.map((k, i) => [k, { delay: (5 - i) * 0.06, span: 0.65 }])),
  },
  loops: {
    high: (t) => Object.fromEntries(gk.map((k, i) => [k, { x: 0.6 * Math.sin(t / 700 + i * 1.3), y: 0.5 * Math.cos(t / 900 + i * 2.1) }])),
  },
}));
