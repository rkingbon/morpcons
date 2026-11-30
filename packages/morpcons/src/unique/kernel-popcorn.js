/** @mc-source  Kernel → Popcorn — the kernel puffs up into a crown of popcorn and a striped tub draws in beneath it. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { align, blob, line, poly, resample } from '../shapes.js';

// Popcorn crown: four puffs on top, a flat bottom where it sits in the tub. 15 points, clockwise from the bottom-left.
const crown = [
  [5.2, 10.6, 0.3], [4.2, 8], [5.6, 5.4], [8, 5.6, 0.1], [8.6, 3.2], [10.6, 2.4], [12, 3.6, 0.1],
  [13.4, 2.4], [15.4, 3.2], [16, 5.6, 0.1], [18.4, 5.4], [19.8, 8], [18.8, 10.6, 0.3], [15.4, 10.6, 0], [8.6, 10.6, 0],
];
// Kernel: a corn kernel — broad rounded crown, tapering to a blunt tip.
const kernel = align(resample([
  [12, 4.6], [15.6, 5.4], [17.4, 8.2], [16.8, 12.2], [14.8, 16.4], [12.6, 19.6, 0.4], [11.4, 19.6, 0.4],
  [9.2, 16.4], [7.2, 12.2], [6.6, 8.2], [8.4, 5.4],
], 15), crown);

export default registerMorpCon(defineMorpCon({
  name: 'kernel-popcorn',
  title: 'Kernel to Popcorn',
  category: 'lifestyle',
  tier: 'paid',
  tags: ['popcorn', 'kernel', 'corn', 'pop', 'movie', 'snack', 'cinema', 'film', 'surprise'],
  states: ['kernel', 'popped'],
  duration: 660,
  parts: {
    body: { d: blob(kernel), origin: [12, 8], popped: { d: blob(crown) } },
    germ: { d: blob([[10.6, 13.4], [12, 16.6], [13.4, 13.4]], { closed: false }), popped: { draw: 0, opacity: 0 } },
    tub: { d: poly([5.4, 12.4], [7.2, 21], [16.8, 21], [18.6, 12.4]), draw: 0, popped: { draw: 1 } },
    stripeL: { d: line(10, 13, 10.5, 19), draw: 0, popped: { draw: 1 } },
    stripeR: { d: line(14, 13, 13.5, 19), draw: 0, popped: { draw: 1 } },
  },
  transitions: {
    'kernel>popped': {
      germ: { span: 0.2 },
      body: { delay: 0.1, span: 0.65, ease: 'outBack', pop: 0.12 },
      tub: { delay: 0.4, span: 0.5, ease: 'out' },
      stripeL: { delay: 0.62, span: 0.38 },
      stripeR: { delay: 0.68, span: 0.32 },
    },
    'popped>kernel': {
      stripeL: { span: 0.2 },
      stripeR: { span: 0.2 },
      tub: { span: 0.35 },
      body: { delay: 0.2, span: 0.75, ease: 'inOut' },
      germ: { delay: 0.7, span: 0.3 },
    },
  },
}));
