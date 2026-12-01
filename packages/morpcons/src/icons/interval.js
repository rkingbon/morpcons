/** @mc-source  Interval Timer: work ↔ rest — the active highlight slides around the dial from the long work segment to the short rest segment. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { arc, line, polar } from '../shapes.js';

const C = [12, 13.5];
const R = 8;
const [hx, hy] = polar(C[0], C[1], 4, 30);

export default registerMorpCon(defineMorpCon({
  name: 'interval',
  title: 'Interval Timer',
  category: 'fitness',
  tier: 'paid',
  tags: ['interval', 'hiit', 'timer', 'rounds', 'tabata'],
  states: ['work', 'rest'],
  duration: 620,
  parts: {
    button: { d: 'M 10 2.5 L 14 2.5 M 12 2.5 L 12 4.5' },
    workTrack: { d: arc(C[0], C[1], R, -78, 138), opacity: 0.3 },
    restTrack: { d: arc(C[0], C[1], R, 162, 258), opacity: 0.3 },
    active: { d: arc(C[0], C[1], R, -78, 282), origin: C, draw: 216 / 360, rest: { rotate: 240, draw: 96 / 360 } },
    hand: { d: line(C[0], C[1], hx, hy), origin: C, rest: { rotate: 180 } },
  },
  transitions: {
    'work>rest': { active: { ease: 'inOut' }, hand: { ease: 'outBack' } },
    'rest>work': { active: { ease: 'inOut' }, hand: { ease: 'outBack' } },
  },
}));
