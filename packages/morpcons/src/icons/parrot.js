/** @mc-source  Parrot: idle ↔ talking — the hooked beak opens and three speech dots pop beside it. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { blob, circle, line } from '../shapes.js';

// Perched side view facing right, clockwise from the crest. Round head, full chest, long tail to the lower left.
const body = [
  [9.6, 2.6, 0], [12.4, 3.4], [14.6, 6], [14.4, 9.6], [13, 13.6], [10.6, 16.4], [7.4, 21, 0], [5.6, 20, 0],
  [7.4, 14.6], [7.6, 9.6], [8.4, 6],
];
const DOT = { opacity: 0, scale: 0.3 };

export default registerMorpCon(defineMorpCon({
  name: 'parrot',
  title: 'Parrot',
  category: 'creatures',
  tier: 'paid',
  tags: ['parrot', 'bird', 'talk', 'tropical', 'pet'],
  states: ['idle', 'talking'],
  duration: 520,
  parts: {
    body: { d: blob(body) },
    // Upper beak: a strong hook curling down from the face.
    beak: { d: blob([[14.4, 4.8, 0], [17.2, 5], [18.6, 7.8], [17, 10.6, 0], [16.6, 8.4], [14.6, 8.6, 0]]) },
    // Lower mandible pivots open at the face.
    jaw: { d: line(14.8, 9.6, 16.2, 10.4), origin: [14.8, 9.6], rotate: 0, talking: { rotate: 28 } },
    eye: { d: circle(11.4, 6.2, 0.9), fill: 1 },
    perch: { d: line(4, 18, 19, 18) },
    dotA: { d: circle(16.6, 14.4, 0.9), fill: 1, origin: [16.6, 14.4], ...DOT, talking: { opacity: 1, scale: 1 } },
    dotB: { d: circle(18.8, 14.4, 0.9), fill: 1, origin: [18.8, 14.4], ...DOT, talking: { opacity: 1, scale: 1 } },
    dotC: { d: circle(21, 14.4, 0.9), fill: 1, origin: [21, 14.4], ...DOT, talking: { opacity: 1, scale: 1 } },
  },
  transitions: {
    'idle>talking': {
      jaw: { span: 0.4, ease: 'outBack' },
      dotA: { delay: 0.3, span: 0.35, ease: 'outBack' },
      dotB: { delay: 0.45, span: 0.35, ease: 'outBack' },
      dotC: { delay: 0.6, span: 0.35, ease: 'outBack' },
    },
    'talking>idle': {
      dotC: { span: 0.3 },
      dotB: { delay: 0.1, span: 0.3 },
      dotA: { delay: 0.2, span: 0.3 },
      jaw: { delay: 0.3, span: 0.5, ease: 'inOut' },
    },
  },
  loops: {
    talking: (t) => ({ jaw: { rotate: -Math.max(0, Math.sin(t / 120)) * 14 } }),
  },
}));
