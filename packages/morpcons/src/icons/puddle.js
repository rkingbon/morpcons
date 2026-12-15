/** @mc-source  Puddle: still ↔ splash — the drop falls into the oval puddle, the puddle bounces and splash droplets jump out in a crown. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { blob, ellipsePts, line, polar } from '../shapes.js';

const oval = (rx, ry) => blob(ellipsePts(12, 18, rx, ry, 8));
const drop = 'M 12 3 C 12 3 9.5 6.4 9.5 8 A 2.5 2.5 0 0 0 14.5 8 C 14.5 6.4 12 3 12 3 Z';
const O = [12, 15.5];
const crown = {};
[-162, -122, -58, -18].forEach((a, i) => {
  const s = (r1, r2) => { const [x1, y1] = polar(O[0], O[1], r1, a); const [x2, y2] = polar(O[0], O[1], r2, a); return line(x1, y1, x2, y2); };
  crown[`c${i}`] = { d: s(0.5, 1), opacity: 0, splash: { d: s(4, 6.2), opacity: 1 } };
});
const ck = Object.keys(crown);

export default registerMorpCon(defineMorpCon({
  name: 'puddle',
  title: 'Puddle',
  category: 'sky',
  tier: 'paid',
  tags: ['puddle', 'splash', 'rain', 'wet', 'ground'],
  states: ['still', 'splash'],
  duration: 650,
  parts: {
    puddle: { d: oval(9, 2.6), origin: [12, 18] },
    drop: { d: drop, origin: [12, 8], splash: { y: 10, scale: 0, opacity: 0 } },
    ...crown,
  },
  transitions: {
    'still>splash': {
      drop: { span: 0.4, ease: 'in' },
      puddle: { delay: 0.3, span: 0.5, pop: 0.06 },
      ...Object.fromEntries(ck.map((k, i) => [k, { delay: 0.35 + (i % 2) * 0.05, span: 0.6, ease: 'out' }])),
    },
    'splash>still': {
      ...Object.fromEntries(ck.map((k) => [k, { span: 0.35 }])),
      drop: { delay: 0.3, span: 0.7, ease: 'outBack' },
    },
  },
}));
