/** @mc-source  Cutlery: closed ↔ open — the crossed fork and knife swing apart to stand side by side. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line } from '../shapes.js';

const fork = { origin: [7, 14], x: 5, rotate: 40, open: { x: 0, rotate: 0 } };
const knife = { origin: [21, 14], x: -9, rotate: -40, open: { x: 0, rotate: 0 } };

export default registerMorpCon(defineMorpCon({
  name: 'cutlery',
  title: 'Cutlery',
  category: 'food',
  tier: 'free',
  tags: ['cutlery', 'fork', 'knife', 'restaurant', 'dining'],
  states: ['closed', 'open'],
  duration: 520,
  parts: {
    tines: { d: 'M 3 2 L 3 9 A 2 2 0 0 0 5 11 L 9 11 A 2 2 0 0 0 11 9 L 11 2', ...fork },
    forkStem: { d: line(7, 2, 7, 22), ...fork },
    blade: { d: 'M 21 15 L 21 2 A 5 5 0 0 0 16 7 L 16 13 A 2 2 0 0 0 18 15 Z', ...knife },
    knifeStem: { d: line(21, 15, 21, 22), ...knife },
  },
  timing: {
    tines: { ease: 'spring' },
    forkStem: { ease: 'spring' },
    blade: { delay: 0.06, span: 0.94, ease: 'spring' },
    knifeStem: { delay: 0.06, span: 0.94, ease: 'spring' },
  },
}));
