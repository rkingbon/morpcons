/** @mc-source  Petri Dish: empty ↔ growing — colony dots appear in the dish one by one and slowly widen. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle } from '../shapes.js';

const rim = 'M 2.5 10.5 A 9.5 4.5 0 0 1 21.5 10.5 A 9.5 4.5 0 0 1 2.5 10.5';
const wall = 'M 2.5 10.5 L 2.5 13 A 9.5 4.5 0 0 0 21.5 13 L 21.5 10.5';

const colony = (x, y, r) => ({ d: circle(x, y, 0), origin: [x, y], fill: 1, opacity: 0, growing: { d: circle(x, y, r), opacity: 1 } });
const COLONIES = { c0: [8, 10.2, 0.9], c1: [12.6, 8.4, 0.5], c2: [15.8, 10.8, 0.7], c3: [11.6, 12, 0.4] };

export default registerMorpCon(defineMorpCon({
  name: 'petri-dish',
  title: 'Petri Dish',
  category: 'lab',
  tier: 'paid',
  tags: ['petri', 'dish', 'culture', 'bacteria', 'biology'],
  states: ['empty', 'growing'],
  duration: 620,
  parts: {
    rim: { d: rim },
    wall: { d: wall },
    ...Object.fromEntries(Object.entries(COLONIES).map(([k, [x, y, r]]) => [k, colony(x, y, r)])),
  },
  loops: {
    growing: (t) => Object.fromEntries(Object.keys(COLONIES).map((k, i) => [k, { scale: 1 + 0.18 * Math.sin(t / 700 + i * 1.7) }])),
  },
  transitions: {
    'empty>growing': Object.fromEntries(Object.keys(COLONIES).map((k, i) => [k, { delay: i * 0.15, span: 0.55, ease: 'outBack' }])),
    'growing>empty': Object.fromEntries(Object.keys(COLONIES).map((k, i) => [k, { delay: i * 0.08, span: 0.5, ease: 'in' }])),
  },
}));
