/** @mc-source  Roof: damaged ↔ repaired — the missing shingles slide back down into the gaps on the pitched roof. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { rect } from '../shapes.js';

const tile = (x, y) => rect(x, y, 3, 1.5, 0.6);
// Tile slots on the roof face; two are missing when damaged and wait up and to the side.
const SLOTS = [[6.5, 11], [10.5, 11], [14.5, 11], [10.5, 7.75]];
const MISSING = { t1: [12, 2.5, -25], t3: [15.5, 3, 20] };

const tiles = {};
SLOTS.forEach(([x, y], i) => {
  const key = `t${i}`;
  const off = MISSING[key];
  tiles[key] = off
    ? { d: tile(x, y), origin: [x + 1.5, y + 0.75], x: off[0] - x, y: off[1] - y, rotate: off[2], opacity: 0, repaired: { x: 0, y: 0, rotate: 0, opacity: 1 } }
    : { d: tile(x, y) };
});

export default registerMorpCon(defineMorpCon({
  name: 'roof',
  title: 'Roof',
  category: 'architecture',
  tier: 'paid',
  tags: ['roof', 'roofing', 'repair', 'shingles', 'house'],
  states: ['damaged', 'repaired'],
  duration: 650,
  parts: {
    roof: { d: 'M 2 14.5 L 12 4.5 L 22 14.5' },
    walls: { d: 'M 5 14.5 L 5 21 L 19 21 L 19 14.5' },
    door: { d: 'M 10.5 21 L 10.5 17 L 13.5 17 L 13.5 21' },
    ...tiles,
  },
  transitions: {
    'damaged>repaired': {
      t1: { span: 0.6, ease: 'out' },
      t3: { delay: 0.3, span: 0.6, ease: 'out', pop: 0.15 },
    },
    'repaired>damaged': {
      t3: { span: 0.5, ease: 'in' },
      t1: { delay: 0.25, span: 0.55, ease: 'in' },
    },
  },
}));
