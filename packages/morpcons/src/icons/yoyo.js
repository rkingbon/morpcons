/** @mc-source  Yo-Yo: up ↔ down — the yo-yo drops down its string, spinning as it unwinds, and climbs back up. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { arc, circle, line } from '../shapes.js';

const upY = 8.5, downY = 16;
const at = (y) => ({ y: y - upY });

export default registerMorpCon(defineMorpCon({
  name: 'yoyo',
  title: 'Yo-Yo',
  category: 'games',
  tier: 'paid',
  tags: ['yo-yo', 'toy', 'string', 'trick'],
  states: ['up', 'down'],
  duration: 600,
  parts: {
    string: { d: line(12, 2, 12, upY - 5.2), down: { d: line(12, 2, 12, downY - 5.2) } },
    disc: { d: circle(12, upY, 5.2), down: at(downY) },
    axle: { d: circle(12, upY, 1.2), fill: 1, down: at(downY) },
    groove: { d: arc(12, upY, 3.2, 200, 290), origin: [12, upY], down: { ...at(downY), rotate: 720 } },
  },
  timing: {
    disc: { ease: 'inOut' }, axle: { ease: 'inOut' }, groove: { ease: 'inOut' }, string: { ease: 'inOut' },
  },
  transitions: {
    'down>up': { groove: { ease: 'inOut' } },
  },
  loops: {
    down: (t) => ({ groove: { rotate: t * 0.5 } }),
  },
}));
