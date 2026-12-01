/** @mc-source  Bubble Chart: small ↔ large — three circles on the axes swell to different sizes with a soft pop. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle } from '../shapes.js';

// [x, y, small r, large r]
const bubbles = [
  [8.5, 14.5, 1.2, 2.5],
  [13.5, 7.5, 1.5, 3],
  [18, 15.5, 1, 2],
];

const parts = {};
bubbles.forEach(([x, y, a, b], i) => {
  parts[`b${i}`] = { d: circle(x, y, a), large: { d: circle(x, y, b) } };
});

export default registerMorpCon(defineMorpCon({
  name: 'chart-bubble',
  title: 'Bubble Chart',
  category: 'data-visuals',
  tier: 'paid',
  tags: ['bubble', 'chart', 'size', 'weight', 'plot'],
  states: ['small', 'large'],
  duration: 600,
  parts: {
    axis: { d: 'M 3 3 L 3 19 A 2 2 0 0 0 5 21 L 21 21' },
    ...parts,
  },
  transitions: {
    'small>large': Object.fromEntries(bubbles.map((_, i) => [`b${i}`, { delay: i * 0.12, span: 0.76, ease: 'outBack' }])),
    'large>small': Object.fromEntries(bubbles.map((_, i) => [`b${i}`, { delay: (2 - i) * 0.08, span: 0.76, ease: 'inOut' }])),
  },
}));
