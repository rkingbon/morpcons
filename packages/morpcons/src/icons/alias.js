/** @mc-source  Alias: real ↔ masked — an eye mask slides down over the person's face. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { blob, circle } from '../shapes.js';

const band = blob([
  [6, 6.8, 0], [9, 5.5], [12, 6.3], [15, 5.5], [18, 6.8, 0], [16, 9.4], [12, 8.5], [8, 9.4],
]);
const off = { y: -6, opacity: 0 };

export default registerMorpCon(defineMorpCon({
  name: 'alias',
  title: 'Alias',
  category: 'identity',
  tier: 'paid',
  tags: ['alias', 'pseudonym', 'mask', 'anonymous profile', 'persona', 'hide identity'],
  states: ['real', 'masked'],
  duration: 560,
  parts: {
    eyes: { role: 'mask', d: circle(9.3, 7.5, 0.75) + ' ' + circle(14.7, 7.5, 0.75), fill: 1, maskWidth: 0.6 },
    // a clean gap around the mask where it crosses the head outline
    gap: { role: 'mask', d: band, fill: 1, maskWidth: 1.6, ...off, masked: { y: 0, opacity: 1 } },
    head: { d: circle(12, 7, 4), mask: 'gap' },
    body: { d: 'M 5 21 L 5 19 A 4 4 0 0 1 9 15 L 15 15 A 4 4 0 0 1 19 19 L 19 21' },
    band: { d: band, fill: 1, mask: 'eyes', ...off, masked: { y: 0, opacity: 1 } },
  },
  transitions: {
    'real>masked': { band: { span: 0.75, ease: 'outBack' }, gap: { span: 0.75, ease: 'outBack' } },
    'masked>real': { band: { span: 0.6, ease: 'in' }, gap: { span: 0.6, ease: 'in' } },
  },
}));
