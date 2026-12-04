/** @mc-source  Wine Glass: empty ↔ full — wine rises in the bowl, its surface tilts and settles. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line } from '../shapes.js';

// Wine: a chord across the bowl's inner circle (centre 12,8 r 3.5) closed by the arc under it.
const wine = (y) => {
  const dx = Math.sqrt(Math.max(0, 3.5 ** 2 - (y - 8) ** 2));
  return `M ${12 - dx} ${y} L ${12 + dx} ${y} A 3.5 3.5 0 0 1 ${12 - dx} ${y} Z`;
};

export default registerMorpCon(defineMorpCon({
  name: 'wine',
  title: 'Wine Glass',
  category: 'food',
  tier: 'free',
  tags: ['wine', 'glass', 'drink', 'bar', 'red'],
  states: ['empty', 'full'],
  duration: 600,
  parts: {
    bowl: { d: 'M 6.5 3 L 17.5 3 L 17.5 8 A 5.5 5.5 0 0 1 6.5 8 Z' },
    stem: { d: line(12, 13.5, 12, 20.5) },
    base: { d: line(8, 20.5, 16, 20.5) },
    wine: { d: wine(11.45), fill: 1, opacity: 0, origin: [12, 9], full: { d: wine(8.5), opacity: 1 } },
  },
  transitions: {
    'empty>full': { wine: { span: 1, ease: 'out', wiggle: 9 } },
    'full>empty': { wine: { span: 0.8, ease: 'inOut' } },
  },
}));
