/** @mc-source  Protection off ↔ on — the shield pops, fills, and a check is cut out of it. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { poly } from '../shapes.js';

const shield =
  'M 12 21.5 C 7.5 20 4 17.5 4 12.5 L 4 5.5 C 6.5 5.5 9.5 4.5 12 2.5 C 14.5 4.5 17.5 5.5 20 5.5 L 20 12.5 C 20 17.5 16.5 20 12 21.5 Z';
const check = poly([8.5, 12], [11, 14.5], [15.5, 10]);

export default registerMorpCon(defineMorpCon({
  name: 'shield',
  title: 'Shield',
  category: 'security',
  tier: 'paid',
  tags: ['shield', 'security', 'protection', 'protected', 'safe', 'antivirus', 'guard', 'on', 'off'],
  states: ['off', 'on'],
  duration: 520,
  parts: {
    cut: { role: 'mask', d: check, maskWidth: 1, draw: 0, on: { draw: 1 } },
    shield: { d: shield, mask: 'cut', on: { fill: 1 } },
  },
  transitions: {
    'off>on': { shield: { span: 0.6, pop: 0.1, ease: 'out' }, cut: { delay: 0.4, span: 0.6, ease: 'out' } },
    'on>off': { cut: { span: 0.4 }, shield: { delay: 0.25, span: 0.75 } },
  },
}));
