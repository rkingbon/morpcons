/** @mc-source  Baby Bottle: empty ↔ full — milk rises up past the tick marks and the nipple wiggles. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, rect } from '../shapes.js';

const ticks = `${line(13, 13.5, 16, 13.5)} ${line(13, 16.5, 16, 16.5)}`;

export default registerMorpCon(defineMorpCon({
  name: 'baby-bottle',
  title: 'Baby Bottle',
  category: 'health',
  tier: 'paid',
  tags: ['baby', 'bottle', 'feeding', 'milk', 'infant'],
  states: ['empty', 'full'],
  duration: 620,
  parts: {
    gap: { role: 'mask', d: ticks, maskWidth: 2 },
    nipple: { d: 'M 9.5 7 L 9.5 5.5 C 9.5 3.2 10.9 2 12 2 C 13.1 2 14.5 3.2 14.5 5.5 L 14.5 7', origin: [12, 7] },
    collar: { d: line(6.5, 8, 17.5, 8) },
    body: { d: rect(7, 10, 10, 11, 2.5) },
    milk: { d: rect(9, 19, 6, 0, 0), opacity: 0, fill: 1, mask: 'gap', full: { d: rect(9, 12, 6, 7, 0.5), opacity: 1 } },
    ticks: { d: ticks },
  },
  transitions: {
    'empty>full': {
      milk: { span: 0.8, ease: 'out' },
      nipple: { delay: 0.6, span: 0.4, wiggle: 12 },
    },
    'full>empty': { milk: { span: 0.75, ease: 'inOut' } },
  },
}));
