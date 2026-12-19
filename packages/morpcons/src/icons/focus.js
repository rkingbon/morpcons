/** @mc-source  Focus: blurred ↔ focused — the corner brackets snap in around the subject as the soft blur tightens into a sharp dot. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle } from '../shapes.js';

const corners = {
  tl: { d: 'M 3 8 L 3 5 A 2 2 0 0 1 5 3 L 8 3', dir: [1, 1] },
  tr: { d: 'M 16 3 L 19 3 A 2 2 0 0 1 21 5 L 21 8', dir: [-1, 1] },
  br: { d: 'M 21 16 L 21 19 A 2 2 0 0 1 19 21 L 16 21', dir: [-1, -1] },
  bl: { d: 'M 8 21 L 5 21 A 2 2 0 0 1 3 19 L 3 16', dir: [1, -1] },
};
const brackets = Object.fromEntries(
  Object.entries(corners).map(([k, c]) => [k, { d: c.d, opacity: 0.55, focused: { x: c.dir[0] * 2, y: c.dir[1] * 2, opacity: 1 } }]),
);

export default registerMorpCon(defineMorpCon({
  name: 'focus',
  title: 'Focus',
  category: 'camera',
  tier: 'free',
  tags: ['focus', 'autofocus', 'sharp', 'lens'],
  states: ['blurred', 'focused'],
  duration: 480,
  parts: {
    ...brackets,
    halo: { d: circle(12, 12, 3.6), opacity: 0.35, focused: { d: circle(12, 12, 1.3), opacity: 0 } },
    dot: { d: circle(12, 12, 1.3), opacity: 0.45, fill: 0, focused: { opacity: 1, fill: 1 } },
  },
  timing: Object.fromEntries(Object.keys(corners).map((k) => [k, { ease: 'outBack' }])),
  transitions: {
    'blurred>focused': { halo: { span: 0.6 }, dot: { delay: 0.3, span: 0.7, pop: 0.3 } },
  },
}));
