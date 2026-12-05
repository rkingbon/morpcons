/** @mc-source  Gold Bars: one ↔ stacked — the big bar settles to the bottom left, two more slide and drop in to form a pyramid, and a glint flashes. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { polygon, sparkle } from '../shapes.js';

const bar = (x, y, w, h, inset = 1.2) => polygon([x, y + h], [x + w, y + h], [x + w - inset, y], [x + inset, y]);

export default registerMorpCon(defineMorpCon({
  name: 'gold-bars',
  title: 'Gold Bars',
  category: 'money',
  tier: 'paid',
  tags: ['gold', 'bullion', 'bars', 'asset', 'reserve'],
  states: ['one', 'stacked'],
  duration: 640,
  parts: {
    a: { d: bar(3, 9.5, 18, 8, 2.5), stacked: { d: bar(2, 15.5, 9.5, 5) } },
    b: { d: bar(18.5, 15.5, 9.5, 5), opacity: 0, stacked: { d: bar(12.5, 15.5, 9.5, 5), opacity: 1 } },
    c: { d: bar(7.25, 2.5, 9.5, 5), opacity: 0, stacked: { d: bar(7.25, 8.5, 9.5, 5), opacity: 1 } },
    glint: { d: sparkle(19, 5.5, 2.6, 0.8), origin: [19, 5.5], scale: 0, opacity: 0, stacked: { scale: 1, opacity: 1 } },
  },
  transitions: {
    'one>stacked': {
      a: { span: 0.45, ease: 'out' },
      b: { delay: 0.2, span: 0.45, ease: 'out' },
      c: { delay: 0.45, span: 0.4, ease: 'in' },
      glint: { delay: 0.75, span: 0.25, ease: 'outBack' },
    },
    'stacked>one': { glint: { span: 0.25 }, c: { span: 0.4 }, b: { delay: 0.2, span: 0.4 }, a: { delay: 0.35, span: 0.65, ease: 'outBack' } },
  },
}));
