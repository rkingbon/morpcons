/** @mc-source  Prism: idle ↔ refracting — a beam enters the triangular prism, and fans out into three rays. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, polygon } from '../shapes.js';

const T = [[10, 4], [17.5, 18], [2.5, 18]];
const IN = [6.3, 11]; // on the left face
const OUT = [13.9, 11.4]; // on the right face
const rays = [[21.5, 8.5], [21.5, 12.2], [21.5, 16]];

const parts = {
  body: { d: polygon(...T) },
  beam: { d: line(2, 9.6, ...IN), draw: 0.55, refracting: { draw: 1 } },
};
const timing = {
  beam: { span: 0.35, ease: 'in' },
};
rays.forEach((p, i) => {
  parts[`r${i}`] = { d: line(...OUT, ...p), draw: 0, refracting: { draw: 1 } };
  timing[`r${i}`] = { delay: 0.4 + i * 0.07, span: 0.45, ease: 'out' };
});

export default registerMorpCon(defineMorpCon({
  name: 'prism',
  title: 'Prism',
  category: 'geometry',
  tier: 'paid',
  tags: ['prism', 'refraction', 'light', 'triangle', 'spectrum'],
  states: ['idle', 'refracting'],
  duration: 760,
  parts,
  timing,
  transitions: {
    'refracting>idle': {
      beam: { delay: 0.35, span: 0.5 },
      r0: { delay: 0, span: 0.4 },
      r1: { delay: 0, span: 0.4 },
      r2: { delay: 0, span: 0.4 },
    },
  },
}));
