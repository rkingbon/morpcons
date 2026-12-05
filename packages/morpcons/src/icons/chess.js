/** @mc-source  Chess: idle ↔ moved — the knight leaps off its base, turns in mid-air and lands facing the other way. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, rect } from '../shapes.js';

const knight =
  'M 8 18 C 8 15.4 10 14 11 12.6 L 6.6 13 C 5.4 13.1 4.6 12 5.2 11 L 8.5 6.2 L 10.5 3 L 12.2 5 C 15.5 5.6 17 8.5 17 12 L 16.5 18 Z';
// Mirror a path of absolute x/y pairs around x = 12.
const mirror = (d) => { let i = 0; return d.replace(/-?\d*\.?\d+/g, (m) => String(i++ % 2 === 0 ? 24 - +m : +m)); };
const jump = { span: 1, ease: 'inOut', hop: 3 };

export default registerMorpCon(defineMorpCon({
  name: 'chess',
  title: 'Chess',
  category: 'games',
  tier: 'free',
  tags: ['chess', 'knight', 'strategy', 'board', 'move'],
  states: ['idle', 'moved'],
  duration: 560,
  parts: {
    base: { d: rect(5.5, 18, 13, 3, 1) },
    knight: { d: knight, moved: { d: mirror(knight) } },
    eye: { d: circle(11.2, 8.2, 0.8), fill: 1, moved: { d: circle(12.8, 8.2, 0.8) } },
  },
  timing: {
    knight: jump,
    eye: jump,
    base: { delay: 0.75, span: 0.25, pop: -0.06 },
  },
}));
