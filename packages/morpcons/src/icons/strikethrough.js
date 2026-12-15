/** @mc-source  Strikethrough: off ↔ on — a horizontal line slices through the middle of the S from left to right, splitting it as it goes. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line } from '../shapes.js';

const S = 'M 17 6 C 16 4.6 14.5 4 12 4 C 8.6 4 7 5.8 7 8 C 7 10.4 9.5 11.4 12 12 C 14.5 12.6 17 13.6 17 16 C 17 18.4 15 20 12 20 C 9 20 7.4 19.2 6.5 17.6';

export default registerMorpCon(defineMorpCon({
  name: 'strikethrough',
  title: 'Strikethrough',
  category: 'text',
  tier: 'free',
  tags: ['strikethrough', 'strike', 'cross out', 'delete', 'format', 'text'],
  states: ['off', 'on'],
  duration: 520,
  parts: {
    m: { role: 'mask', d: line(3, 12, 21, 12), maskWidth: 2.6, draw: 0, on: { draw: 1 } },
    s: { d: S, mask: 'm' },
    ghost: { d: line(4, 12, 20, 12), opacity: 0.3, on: { opacity: 0 } },
    strike: { d: line(4, 12, 20, 12), draw: 0, on: { draw: 1 } },
  },
  timing: {
    m: { ease: 'out' },
    strike: { ease: 'out' },
    ghost: { span: 0.3 },
  },
  transitions: {
    'on>off': { m: { ease: 'in' }, strike: { ease: 'in' }, ghost: { delay: 0.6, span: 0.4 } },
  },
}));
