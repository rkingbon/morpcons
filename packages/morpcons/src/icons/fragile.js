/** @mc-source  Fragile: intact ↔ cracked — a zigzag crack runs down the wine glass, cutting the bowl, with a small jolt. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, poly } from '../shapes.js';

const bowl = 'M 6.5 3 L 17.5 3 L 17 8 C 16.6 11.4 14.6 13.5 12 13.5 C 9.4 13.5 7.4 11.4 7 8 Z';
const crack = poly([12.6, 1.5], [10.6, 5.5], [13.6, 8], [11.2, 12], [12.2, 15]);
const cut = { mask: 'crack' };

export default registerMorpCon(defineMorpCon({
  name: 'fragile',
  title: 'Fragile',
  category: 'shipping',
  tier: 'paid',
  tags: ['fragile', 'handle with care', 'glass', 'breakable', 'warning'],
  states: ['intact', 'cracked'],
  duration: 520,
  parts: {
    crack: { role: 'mask', d: crack, maskWidth: 1.6, draw: 0, cracked: { draw: 1 } },
    bowl: { d: bowl, ...cut },
    stem: { d: line(12, 13.5, 12, 20.5), ...cut },
    foot: { d: line(8, 21, 16, 21) },
  },
  transitions: {
    'intact>cracked': { crack: { span: 0.6, ease: 'out' }, bowl: { delay: 0.5, span: 0.5, shake: 0.5 }, stem: { delay: 0.5, span: 0.5, shake: 0.5 }, foot: { delay: 0.5, span: 0.5, shake: 0.5 } },
    'cracked>intact': { crack: { span: 0.6, ease: 'inOut' } },
  },
}));
