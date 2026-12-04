/** @mc-source  Hedgehog: relaxed ↔ curled — the side profile rolls into a ball, snout tucked, spines kept along the top. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { blob, circle } from '../shapes.js';

// Relaxed side view facing right: snout, spiky back, small feet. 19 points, clockwise-from-snout over the back.
const relaxed = [
  [21, 15.4, 0.4], [18, 11.6], [16.4, 6.2, 0], [14.6, 9.2, 0], [13, 3.6, 0], [11, 8, 0], [9, 3.2, 0], [7.4, 8, 0],
  [5, 4.6, 0], [4.6, 9.6, 0], [2.4, 10.4, 0], [3.2, 15], [4.8, 19], [6.4, 21, 0], [9.6, 21, 0], [12, 18.6],
  [14.4, 21, 0], [17.4, 21, 0], [19, 17.6],
];
// Curled ball (centre 11.5, 14): spikes only on the upper arc, snout a small nub at the front.
const C = [11.5, 14];
const at = (deg, r) => [C[0] + r * Math.cos((deg * Math.PI) / 180), C[1] + r * Math.sin((deg * Math.PI) / 180)];
const curled = [
  [...at(14, 8.6), 0.4], [...at(-18, 7.2)], [...at(-40, 10.2), 0], [...at(-54, 7.4), 0], [...at(-70, 10.4), 0], [...at(-84, 7.4), 0],
  [...at(-100, 10.4), 0], [...at(-114, 7.4), 0], [...at(-130, 10.2), 0], [...at(-146, 7.4), 0], [...at(-164, 9.4), 0],
  [...at(-185, 7.4)], [...at(-210, 7.4)], [...at(-235, 7.4)], [...at(-258, 7.4)], [...at(-280, 7.4)],
  [...at(-302, 7.4)], [...at(-322, 7.4)], [...at(-340, 7.4)],
];

export default registerMorpCon(defineMorpCon({
  name: 'hedgehog',
  title: 'Hedgehog',
  category: 'creatures',
  tier: 'paid',
  tags: ['hedgehog', 'spiky', 'defense', 'animal', 'garden'],
  states: ['relaxed', 'curled'],
  duration: 600,
  parts: {
    body: { d: blob(relaxed), curled: { d: blob(curled) } },
    eye: { d: circle(17.4, 14, 0.8), fill: 1, origin: [17.4, 14], scale: 1, curled: { scale: 0 } },
  },
  transitions: {
    'relaxed>curled': {
      eye: { span: 0.3 },
      body: { span: 0.85, ease: 'outBack' },
    },
    'curled>relaxed': {
      body: { span: 0.8, ease: 'inOut' },
      eye: { delay: 0.6, span: 0.4, ease: 'outBack' },
    },
  },
}));
