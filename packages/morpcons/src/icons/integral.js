/** @mc-source  Integral: idle ↔ evaluated — the long S slides aside as a small curve draws in and the area under it shades. */
import { defineMorpCon, registerMorpCon } from '../core.js';

const S = 'M 6 19.5 C 7.5 21.5 10 20.5 10.5 17 L 12 7 C 12.5 3.5 15 2.5 16.5 4.5';
const AREA = 'M 14.5 19 L 14.5 14.5 C 16.5 12.5 18 14.5 21 10 L 21 19 Z';
const CURVE = 'M 14.5 14.5 C 16.5 12.5 18 14.5 21 10';

export default registerMorpCon(defineMorpCon({
  name: 'integral',
  title: 'Integral',
  category: 'math',
  tier: 'paid',
  tags: ['integral', 'calculus', 'area', 'antiderivative', 'math'],
  states: ['idle', 'evaluated'],
  duration: 760,
  parts: {
    s: { d: S, origin: [11.25, 12], evaluated: { x: -5, scale: 0.9 } },
    area: { d: AREA, opacity: 0, fill: 0, evaluated: { opacity: 0.3, fill: 1 } },
    curve: { d: CURVE, draw: 0, evaluated: { draw: 1 } },
    base: { d: 'M 14.5 19 L 21 19', draw: 0, evaluated: { draw: 1 } },
  },
  timing: {
    s: { span: 0.5, ease: 'out' },
    base: { delay: 0.25, span: 0.35, ease: 'out' },
    curve: { delay: 0.35, span: 0.45, ease: 'out' },
    area: { delay: 0.6, span: 0.4, ease: 'out' },
  },
  transitions: {
    'evaluated>idle': {
      area: { delay: 0, span: 0.3 },
      curve: { delay: 0, span: 0.4 },
      base: { delay: 0.1, span: 0.4 },
      s: { delay: 0.35, span: 0.65 },
    },
  },
}));
