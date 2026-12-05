/** @mc-source  Tent: closed ↔ open — the zipped seam splits and the door flaps roll back, opening a dark doorway. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, polygon } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'tent',
  title: 'Tent',
  category: 'trips',
  tier: 'free',
  tags: ['tent', 'camping', 'camp', 'outdoors', 'shelter'],
  states: ['closed', 'open'],
  duration: 560,
  parts: {
    shell: { d: polygon([2.5, 20], [12, 5], [21.5, 20]) },
    poleL: { d: line(12, 5, 10.5, 2.5) },
    poleR: { d: line(12, 5, 13.5, 2.5) },
    // A collapsed triangle reads as the zip seam; opened, it is the filled doorway.
    door: { d: polygon([12, 10], [12, 20], [12, 20]), open: { d: polygon([12, 10], [8.5, 20], [15.5, 20]), fill: 1 } },
  },
  transitions: {
    'closed>open': { door: { ease: 'outBack' }, shell: { delay: 0.5, span: 0.5, pop: 0.03 } },
    'open>closed': { door: { ease: 'inOut' } },
  },
}));
