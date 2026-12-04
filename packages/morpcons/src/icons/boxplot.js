/** @mc-source  Box Plot: narrow ↔ wide — both boxes stretch vertically and their whiskers reach further out. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, rect } from '../shapes.js';

const W = 6;
const box = (x, top, bot) => rect(x - W / 2, top, W, bot - top, 1);
const median = (x, y) => line(x - W / 2, y, x + W / 2, y);
// Whisker caps and stems as one path: top cap, upper stem, lower stem, bottom cap.
const whisk = (x, lo, top, bot, hi) =>
  `M ${x - 1.5} ${lo} L ${x + 1.5} ${lo} M ${x} ${lo} L ${x} ${top} M ${x} ${bot} L ${x} ${hi} M ${x - 1.5} ${hi} L ${x + 1.5} ${hi}`;

const plot = (x, [lo, top, bot, hi, med]) => ({ whisk: whisk(x, lo, top, bot, hi), box: box(x, top, bot), med: median(x, med) });

const A = 7;
const B = 17;
// [whisker top, box top, box bottom, whisker bottom, median]
const na = plot(A, [5.5, 9, 15, 18.5, 12]);
const nb = plot(B, [7, 10.5, 16.5, 20, 13.5]);
const wa = plot(A, [3, 6, 16, 21, 11]);
const wb = plot(B, [4, 7.5, 18, 21, 13]);

export default registerMorpCon(defineMorpCon({
  name: 'boxplot',
  title: 'Box Plot',
  category: 'data-visuals',
  tier: 'paid',
  tags: ['box plot', 'whisker', 'quartile', 'spread', 'statistics'],
  states: ['narrow', 'wide'],
  duration: 600,
  parts: {
    whiskA: { d: na.whisk, wide: { d: wa.whisk } },
    boxA: { d: na.box, wide: { d: wa.box } },
    medA: { d: na.med, wide: { d: wa.med } },
    whiskB: { d: nb.whisk, wide: { d: wb.whisk } },
    boxB: { d: nb.box, wide: { d: wb.box } },
    medB: { d: nb.med, wide: { d: wb.med } },
  },
  transitions: {
    'narrow>wide': {
      boxA: { span: 0.6, ease: 'outBack' }, medA: { span: 0.6, ease: 'outBack' }, whiskA: { delay: 0.15, span: 0.7, ease: 'outBack' },
      boxB: { delay: 0.12, span: 0.6, ease: 'outBack' }, medB: { delay: 0.12, span: 0.6, ease: 'outBack' }, whiskB: { delay: 0.27, span: 0.7, ease: 'outBack' },
    },
    'wide>narrow': {
      whiskA: { span: 0.6 }, boxA: { delay: 0.15, span: 0.7 }, medA: { delay: 0.15, span: 0.7 },
      whiskB: { delay: 0.1, span: 0.6 }, boxB: { delay: 0.25, span: 0.7 }, medB: { delay: 0.25, span: 0.7 },
    },
  },
}));
