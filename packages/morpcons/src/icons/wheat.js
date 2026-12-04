/** @mc-source  Wheat: growing ↔ harvested — a cut line sweeps through the stalks, which gather into a sheaf and get tied with a band. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { blob, line } from '../shapes.js';

const rad = (d) => (d * Math.PI) / 180;
// Ear of grain: a lens standing on (x, base), `h` tall.
const ear = (x, base, h) => blob([[x, base, 0], [x + 1.7, base - h * 0.45], [x, base - h, 0], [x - 1.7, base - h * 0.45]]);
// Stalks: growing x, ear height, sheaf lean in degrees.
const stalks = [[6.5, 6, -26], [12, 7, 0], [17.5, 6, 26]];
const TIE = [12, 15.5];
const TOP = 10.5;
// In the sheaf every stalk passes through the tie point.
const sheaf = (a) => {
  const t = Math.tan(rad(a));
  return { top: [TIE[0] + t * (TIE[1] - TOP), TOP], bottom: [TIE[0] - t * (21 - TIE[1]), 21] };
};

export default registerMorpCon(defineMorpCon({
  name: 'wheat',
  title: 'Wheat',
  category: 'outdoors',
  tier: 'paid',
  tags: ['wheat', 'grain', 'harvest', 'farm', 'crop'],
  states: ['growing', 'harvested'],
  duration: 650,
  parts: {
    ...Object.fromEntries(stalks.flatMap(([x, h, a], i) => {
      const s = sheaf(a);
      return [
        [`s${i}`, { d: line(x, 21, x, TOP), harvested: { d: line(...s.bottom, ...s.top) } }],
        [`e${i}`, { d: ear(x, TOP, h), origin: [x, TOP], harvested: { x: s.top[0] - x, rotate: a } }],
      ];
    })),
    cut: { d: line(3, 18.5, 21, 18.5), opacity: 0 },
    band: { d: line(9.5, TIE[1], 14.5, TIE[1]), draw: 0, harvested: { draw: 1 } },
  },
  transitions: {
    'growing>harvested': {
      cut: { span: 0.4, flash: 1, ease: 'out' },
      ...Object.fromEntries(stalks.flatMap((_, i) => [[`s${i}`, { delay: 0.25, span: 0.6 }], [`e${i}`, { delay: 0.25, span: 0.6 }]])),
      band: { delay: 0.7, span: 0.3, ease: 'out' },
    },
    'harvested>growing': {
      band: { span: 0.3 },
      ...Object.fromEntries(stalks.flatMap((_, i) => [[`s${i}`, { delay: 0.2, span: 0.8, ease: 'outBack' }], [`e${i}`, { delay: 0.2, span: 0.8, ease: 'outBack' }]])),
    },
  },
}));
