/** @mc-source  Reusable Tote: empty ↔ full — the flat canvas bag puffs out as a baguette and an orange poke from the top. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { blob, circle, ellipsePts } from '../shapes.js';

const bag = (b) => blob([[5, 10, 0], [12, 10, 1], [19, 10, 0], [19 + b, 15.5, 1], [19, 21, 0], [12, 21 + b * 0.4, 1], [5, 21, 0], [5 - b, 15.5, 1]]);
const tilt = (cx, cy, rx, ry, deg) => {
  const a = (deg * Math.PI) / 180, c = Math.cos(a), s = Math.sin(a);
  return blob(ellipsePts(0, 0, rx, ry, 8).map(([x, y]) => [cx + x * c - y * s, cy + x * s + y * c]));
};
const LEAF = blob([[9.5, 18, 0], [9.8, 15], [14.5, 13.2, 0], [14.2, 16.4]]);
const pokeUp = { y: 4, opacity: 0, full: { y: 0, opacity: 1 } };

export default registerMorpCon(defineMorpCon({
  name: 'tote',
  title: 'Reusable Tote',
  category: 'ecology',
  tier: 'paid',
  tags: ['tote', 'reusable', 'bag', 'canvas', 'shopping'],
  states: ['empty', 'full'],
  duration: 640,
  parts: {
    strap: { d: 'M 8 10 C 8 2.6 16 2.6 16 10' },
    bread: { d: tilt(10, 7, 1.4, 3.4, -25), ...pokeUp },
    orange: { d: circle(14.3, 8.2, 2), ...pokeUp },
    bag: { d: bag(0), full: { d: bag(1.2) } },
    leaf: { d: LEAF, origin: [12, 15.5] },
  },
  timing: { bag: { span: 0.5, ease: 'outBack' } },
  transitions: {
    'empty>full': { bread: { delay: 0.2, span: 0.6, ease: 'outBack' }, orange: { delay: 0.3, span: 0.6, ease: 'outBack' }, leaf: { span: 0.5, pop: 0.15 } },
    'full>empty': { bread: { span: 0.4, ease: 'in' }, orange: { span: 0.4, ease: 'in' }, bag: { delay: 0.25, span: 0.6 } },
  },
}));
