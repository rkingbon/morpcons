/** @mc-source  Beer: empty ↔ full — beer fills the mug and a foam head bubbles up over the rim. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { blob, rect } from '../shapes.js';

const foamUp = [[4, 9, 0], [4, 6.5], [6.5, 4.5], [9.25, 5.5], [11.5, 3.75], [14, 4.75], [16.5, 6], [16, 9, 0]];
const foamFlat = foamUp.map((p, i) => [4 + (i * 12) / 7, 9, i === 0 || i === 7 ? 0 : 1]);

export default registerMorpCon(defineMorpCon({
  name: 'beer',
  title: 'Beer',
  category: 'food',
  tier: 'paid',
  tags: ['beer', 'mug', 'pint', 'pub', 'ale'],
  states: ['empty', 'full'],
  duration: 620,
  parts: {
    mug: { d: 'M 4 9 L 4 19 A 2 2 0 0 0 6 21 L 14 21 A 2 2 0 0 0 16 19 L 16 9' },
    handle: { d: 'M 16 11 L 18 11 A 2 2 0 0 1 20 13 L 20 15 A 2 2 0 0 1 18 17 L 16 17' },
    foam: { d: blob(foamFlat, { closed: false }), full: { d: blob(foamUp, { closed: false }) } },
    beer: { d: rect(7, 18, 6, 0, 0), fill: 1, opacity: 0, full: { d: rect(7, 12, 6, 6, 1), opacity: 1 } },
  },
  transitions: {
    'empty>full': {
      beer: { span: 0.65, ease: 'out' },
      foam: { delay: 0.35, span: 0.65, ease: 'spring' },
    },
    'full>empty': {
      foam: { span: 0.45 },
      beer: { delay: 0.2, span: 0.8 },
    },
  },
}));
