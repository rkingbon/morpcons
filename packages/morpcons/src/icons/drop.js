/** @mc-source  Drop: empty ↔ full — water rises inside the drop with a wavy surface, then pops. */
import { defineMorpCon, registerMorpCon } from '../core.js';

const drop = 'M 12 21.5 C 8.1 21.5 5 18.5 5 14.6 C 5 10.5 9 7 12 2.5 C 15 7 19 10.5 19 14.6 C 19 18.5 15.9 21.5 12 21.5 Z';

// Mask covering everything above the water line (black = hidden). y = surface height.
const f = (n) => Math.round(n * 1000) / 1000;
const sky = (y, a) =>
  `M -4 -8 L 28 -8 L 28 ${f(y)} C 23.5 ${f(y - a)} 19 ${f(y - a)} 16 ${f(y)} C 13 ${f(y + a)} 9 ${f(y + a)} 6 ${f(y)} C 3 ${f(y - a)} -1 ${f(y - a)} -4 ${f(y)} Z`;

export default registerMorpCon(defineMorpCon({
  name: 'drop',
  title: 'Drop',
  category: 'creative',
  tier: 'paid',
  tags: ['drop', 'water', 'fill', 'color', 'ink', 'liquid', 'humidity', 'empty', 'full'],
  states: ['empty', 'full'],
  duration: 640,
  parts: {
    sky: { role: 'mask', d: sky(24.5, 1.4), fill: 1, full: { d: sky(-1.5, 1.4) } },
    water: { d: drop, fill: 1, mask: 'sky', origin: [12, 14] },
    outline: { d: drop, origin: [12, 14] },
  },
  transitions: {
    'empty>full': { sky: { span: 0.8, ease: 'inOut' }, outline: { delay: 0.6, span: 0.4, pop: 0.1 }, water: { delay: 0.6, span: 0.4, pop: 0.1 } },
    'full>empty': { sky: { ease: 'inOut' } },
  },
}));
