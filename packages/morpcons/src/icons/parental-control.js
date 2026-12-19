/** @mc-source  Parental Controls: off ↔ on — a shield wraps around the small child standing in front of the larger adult. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle } from '../shapes.js';

const NUM = /-?(?:\d+\.?\d*|\.\d+)/g;
const SHIELD =
  'M 12 21.5 C 7.5 20 4 17.5 4 12.5 L 4 5.5 C 6.5 5.5 9.5 4.5 12 2.5 C 14.5 4.5 17.5 5.5 20 5.5 L 20 12.5 C 20 17.5 16.5 20 12 21.5 Z';
const shieldAt = (x, y, w, h) => {
  let i = 0;
  return SHIELD.replace(NUM, (n) => String(Math.round((i++ % 2 === 0 ? x + ((n - 4) / 16) * w : y + ((n - 2.5) / 19) * h) * 1000) / 1000));
};

export default registerMorpCon(defineMorpCon({
  name: 'parental-control',
  title: 'Parental Controls',
  category: 'privacy',
  tier: 'paid',
  tags: ['parental controls', 'kids', 'family safety', 'screen time', 'child', 'restrictions'],
  states: ['off', 'on'],
  duration: 600,
  parts: {
    headA: { d: circle(7, 5.5, 2.5) },
    bodyA: { d: 'M 2.5 21 L 2.5 14.5 A 4.5 4.5 0 0 1 11.5 14.5 L 11.5 21' },
    headC: { d: circle(17, 13, 1.7) },
    bodyC: { d: 'M 14.5 19.5 A 2.5 2.5 0 0 1 19.5 19.5' },
    shield: { d: shieldAt(12.5, 8.5, 9, 13.5), origin: [17, 15], opacity: 0, scale: 0.6, draw: 0, on: { opacity: 1, scale: 1, draw: 1 } },
  },
  timing: { shield: { ease: 'out' } },
}));
