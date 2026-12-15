/** @mc-source  Drill Down: up ↔ down — the arrow dives toward the nested box, its head flipping on the way. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, poly, rect } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'drill-down',
  title: 'Drill Down',
  category: 'pointers',
  tier: 'paid',
  tags: ['drill down', 'drill up', 'detail', 'nested', 'zoom in', 'data'],
  states: ['up', 'down'],
  duration: 500,
  parts: {
    outer: { d: rect(3, 3, 18, 18, 3) },
    inner: { d: rect(8, 14, 8, 3.5, 1.2), down: { d: rect(7.5, 14, 9, 3.5, 1.2) } },
    shaft: { d: line(12, 10.5, 12, 6), down: { d: line(12, 6, 12, 10.5) } },
    head: { d: poly([9.5, 8.5], [12, 6], [14.5, 8.5]), down: { d: poly([9.5, 8], [12, 10.5], [14.5, 8]) } },
  },
  transitions: {
    'up>down': { head: { ease: 'inOut' }, inner: { delay: 0.5, span: 0.5, pop: 0.12 } },
    'down>up': { head: { ease: 'inOut' } },
  },
}));
