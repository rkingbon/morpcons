/** @mc-source  Cat: sitting ↔ stretching — the back arches up, the head drops forward and the tail lifts into a curve. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { blob, circle } from '../shapes.js';

// One outline from the left ear clockwise. Same 16 points in both poses.
const sit = [
  [12.6, 3.4, 0], [14.6, 5.2], [16.6, 3.4, 0], [17.6, 7.4], [16, 10.4], [17, 14.5],
  [17.5, 20.5, 0], [15, 20.5, 0], [11.5, 20.5], [8, 20.5, 0], [6, 20.5, 0], [5.4, 16.5],
  [7.2, 12.4], [10.4, 10.2], [12.2, 8.2], [11.9, 5.8],
];
const arch = [
  [16.2, 7, 0], [18.1, 8.4], [20, 7, 0], [20.8, 10.8], [19.4, 13.2], [18.4, 15.4],
  [18.6, 20.5, 0], [16.6, 20.5, 0], [11.5, 15.4], [6.6, 20.5, 0], [4.6, 20.5, 0], [4.4, 14.2],
  [6.6, 9.6], [10.8, 7.4], [14.2, 8.4], [15.4, 9.4],
];

export default registerMorpCon(defineMorpCon({
  name: 'cat',
  title: 'Cat',
  category: 'creatures',
  tier: 'free',
  tags: ['cat', 'pet', 'kitten', 'animal', 'feline'],
  states: ['sitting', 'stretching'],
  duration: 560,
  parts: {
    body: { d: blob(sit), stretching: { d: blob(arch) } },
    eye: { d: circle(15.4, 7.2, 0.9), fill: 1, stretching: { d: circle(18.6, 10.4, 0.9) } },
    tail: {
      d: blob([[5.6, 18.6], [3.2, 17], [2.8, 12.6], [4.2, 9.6]], { closed: false }),
      stretching: { d: blob([[4.6, 12.6], [2.8, 9.6], [3.4, 5.8], [5.6, 3.8]], { closed: false }) },
    },
  },
  transitions: {
    'sitting>stretching': {
      body: { span: 0.85, ease: 'outBack' },
      eye: { span: 0.85, ease: 'outBack' },
      tail: { delay: 0.15, span: 0.85, ease: 'outBack' },
    },
    'stretching>sitting': {
      tail: { span: 0.7 },
      body: { delay: 0.1, span: 0.9, ease: 'inOut' },
      eye: { delay: 0.1, span: 0.9, ease: 'inOut' },
    },
  },
}));
