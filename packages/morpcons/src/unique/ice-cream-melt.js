/** @mc-source  Ice Cream: scoop → melted — the round scoop slumps and drips down the cone, and a drop falls. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { blob, circle, line, poly } from '../shapes.js';

// Scoop: round top, wavy rim where it meets the cone. 15 points, clockwise from the left end of the rim.
const rimX = [17.4, 15.9, 14.3, 12.8, 11.2, 9.7, 8.1, 6.6];
const scoop = [
  [5.6, 10.8, 0.3], [5.4, 7], [8, 3.6], [12, 2.6], [16, 3.6], [18.6, 7], [18.4, 10.8, 0.3],
  ...rimX.map((x, i) => (i % 2 ? [x, 11.2, 0.3] : [x, 12.1])),
];
// Melted: a slumped dome with drips running down outside the cone (long left, short right) and one over the middle.
const melted = [
  [5, 11, 0.6], [5, 8.4], [8, 5.8], [12, 5.2], [16, 5.8], [19, 8.4], [19, 11, 0.6],
  [19.2, 14.4], [17.6, 14.6], [16.6, 12, 0.2], [13.4, 13.6], [11.2, 13.6], [9.8, 12, 0.2], [7, 16.6], [5, 16.4],
];

export default registerMorpCon(defineMorpCon({
  name: 'ice-cream-melt',
  title: 'Ice Cream Melt',
  category: 'lifestyle',
  tier: 'paid',
  tags: ['ice cream', 'cone', 'melt', 'summer', 'dessert', 'hot', 'sweet', 'drip', 'gelato'],
  states: ['scoop', 'melted'],
  duration: 760,
  parts: {
    scoop: { d: blob(scoop), melted: { d: blob(melted) } },
    cone: { d: poly([7, 13], [12, 21.6], [17, 13]) },
    hatch: { d: line(10, 14.6, 13.2, 17.6), melted: { opacity: 0, draw: 0 } },
    drop: { d: circle(5.8, 20.8, 0.9), fill: 1, scale: 0, origin: [5.8, 19.8], melted: { scale: 1 } },
  },
  transitions: {
    'scoop>melted': {
      hatch: { span: 0.3 },
      scoop: { span: 0.85, ease: 'inOut' },
      drop: { delay: 0.7, span: 0.3, ease: 'outBack' },
    },
    'melted>scoop': {
      drop: { span: 0.25 },
      scoop: { delay: 0.1, span: 0.75, ease: 'outBack' },
      hatch: { delay: 0.7, span: 0.3 },
    },
  },
}));
