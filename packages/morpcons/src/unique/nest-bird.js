/** @mc-source  Empty nest → Landed — a bird gliding overhead folds its wings and settles into the nest. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { align, blob, circle, poly } from '../shapes.js';

// Bird sitting in the nest, facing right. Its bottom edge runs along the nest rim. 12 points.
const sitting = [
  [6.6, 13.6, 0], [4.4, 9.6, 0.2], [8.2, 10.4], [10.6, 8.6], [12.6, 5.4], [15.6, 4.4], [17.8, 6.4],
  [17.4, 9.4], [17.8, 12], [17.2, 13.6, 0], [14, 13.9], [10, 13.9],
];
// Bird gliding overhead: a thin gull silhouette, same 12 points.
const gliding = align([
  [9.6, 7, 0.1], [11.6, 4.4], [13.6, 3.4], [15.6, 6, 0.1], [17.6, 3.4], [19.6, 4.4], [21.4, 7, 0.1],
  [19.4, 5.2], [17.6, 4.6], [15.6, 7.2, 0.1], [13.6, 4.6], [11.6, 5.2],
], sitting);

export default registerMorpCon(defineMorpCon({
  name: 'nest-bird',
  title: 'Nest to Bird',
  category: 'nature',
  tier: 'paid',
  tags: ['nest', 'bird', 'home', 'land', 'arrive', 'family', 'welcome', 'nature', 'spring'],
  states: ['empty', 'landed'],
  duration: 720,
  parts: {
    bird: { d: blob(gliding), landed: { d: blob(sitting) } },
    nest: {
      d: blob([
        [3, 13.2, 0.2], [7.6, 14], [12, 14.2], [16.4, 14], [21, 13.2, 0.2], [19.8, 16.8], [16.4, 19.4], [12, 20.2], [7.6, 19.4], [4.2, 16.8],
      ]),
      origin: [12, 20],
    },
    weave: { d: [[6.6, 15.4], [11.2, 15.6], [15.8, 15.4]].map(([x, y]) => poly([x, y], [x + 1.6, y + 2.6])).join(' ') },
    eye: { d: circle(15, 7.2, 0.9), fill: 1, scale: 0, origin: [15, 7.2], landed: { scale: 1 } },
    beak: { d: poly([17.8, 6.8], [20.2, 7.8], [17.6, 8.8]), draw: 0, landed: { draw: 1 } },
    wing: { d: blob([[9, 11.4], [12, 12.2], [14.4, 10]], { closed: false }), draw: 0, landed: { draw: 1 } },
  },
  transitions: {
    'empty>landed': {
      bird: { span: 0.75, ease: 'inOut' },
      nest: { delay: 0.6, span: 0.4, pop: 0.06 },
      wing: { delay: 0.6, span: 0.4 },
      eye: { delay: 0.65, span: 0.35, ease: 'outBack' },
      beak: { delay: 0.6, span: 0.4 },
    },
    'landed>empty': {
      eye: { span: 0.25 },
      beak: { span: 0.25 },
      wing: { span: 0.25 },
      bird: { delay: 0.15, span: 0.85, ease: 'inOut' },
    },
  },
  loops: {
    empty: (t) => ({ bird: { y: Math.sin(t / 500) * 0.6 } }),
  },
}));
