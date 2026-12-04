/** @mc-source  Giraffe: grazing ↔ upright — the long neck swings up from the ground until the head stands tall above the body. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { blob, circle, line } from '../shapes.js';

// One outline, side view facing right, clockwise from the rump. Same 14 points in both poses;
// only the neck and head points (3–11) move.
const up = [
  [4.6, 12.6, 0], [9.6, 13], [12.6, 12.2], [14, 5], [14.2, 2.2, 0], [16, 3.4], [19.6, 4.2], [19.6, 6, 0],
  [16.8, 6.6], [16.4, 12], [16.8, 15.4], [15.6, 17.4, 0], [6, 17.4, 0], [4.4, 15.6],
];
const graze = [
  [4.6, 12.6, 0], [9.6, 13], [12.6, 12.6], [17.2, 13], [20.2, 14.6, 0], [20.8, 16.4], [21.2, 19.4], [19.8, 20.6, 0],
  [18.8, 18.2], [17.6, 15.8], [16.8, 15.6], [15.6, 17.4, 0], [6, 17.4, 0], [4.4, 15.6],
];

export default registerMorpCon(defineMorpCon({
  name: 'giraffe',
  title: 'Giraffe',
  category: 'creatures',
  tier: 'paid',
  tags: ['giraffe', 'safari', 'zoo', 'tall', 'animal'],
  states: ['grazing', 'upright'],
  duration: 620,
  parts: {
    body: { d: blob(graze), upright: { d: blob(up) } },
    eye: { d: circle(19.6, 17.4, 0.8), fill: 1, upright: { d: circle(17, 4.8, 0.8) } },
    legBack: { d: line(6.8, 17.4, 6.8, 21) },
    legFront: { d: line(14.6, 17.4, 14.6, 21) },
    tail: { d: line(4.6, 13.6, 2.8, 17.4) },
  },
  transitions: {
    'grazing>upright': {
      body: { span: 0.9, ease: 'outBack' },
      eye: { span: 0.9, ease: 'outBack' },
      tail: { delay: 0.5, span: 0.5, wiggle: 1 },
    },
    'upright>grazing': {
      body: { span: 0.85, ease: 'inOut' },
      eye: { span: 0.85, ease: 'inOut' },
    },
  },
}));
