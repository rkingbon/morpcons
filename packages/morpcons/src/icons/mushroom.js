/** @mc-source  Mushroom: small ↔ grown — the stem stretches up, the cap widens into a dome and its spots appear. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { blob, circle } from '../shapes.js';

// Cap: dome with a slightly curled rim, flat underside. y = rim height, w = half width, h = dome height.
const cap = (y, w, h) => blob([
  [12 - w, y, 0.3], [12 - w * 0.86, y - h * 0.62], [12 - w * 0.5, y - h * 0.95], [12, y - h],
  [12 + w * 0.5, y - h * 0.95], [12 + w * 0.86, y - h * 0.62], [12 + w, y, 0.3], [12, y + 0.4 * (w / 9), 0.6],
]);
// Stem: open U from under the cap down to the ground.
const stem = (y, w) => blob([[12 - w, y], [12 - w - 0.4, 21, 0.4], [12 + w + 0.4, 21, 0.4], [12 + w, y]], { closed: false });
const spots = [[8.6, 8.6], [14.2, 7]];

export default registerMorpCon(defineMorpCon({
  name: 'mushroom',
  title: 'Mushroom',
  category: 'outdoors',
  tier: 'paid',
  tags: ['mushroom', 'fungi', 'forest', 'toadstool', 'forage'],
  states: ['small', 'grown'],
  duration: 620,
  parts: {
    stem: { d: stem(16.8, 1.6), grown: { d: stem(12.6, 2.4) } },
    cap: { d: cap(16, 5.6, 5), grown: { d: cap(11.6, 9, 8.6) } },
    ...Object.fromEntries(spots.map(([x, y], i) => [`p${i}`, {
      d: circle(x, y, 0.8), fill: 1, origin: [x, y], scale: 0, grown: { scale: 1 },
    }])),
  },
  transitions: {
    'small>grown': {
      stem: { span: 0.7, ease: 'outBack' },
      cap: { delay: 0.05, span: 0.75, ease: 'outBack' },
      p0: { delay: 0.6, span: 0.35, ease: 'outBack' },
      p1: { delay: 0.7, span: 0.3, ease: 'outBack' },
    },
    'grown>small': {
      p0: { span: 0.3 }, p1: { span: 0.3 },
      cap: { delay: 0.2, span: 0.8 },
      stem: { delay: 0.2, span: 0.8 },
    },
  },
}));
