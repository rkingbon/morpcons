/** @mc-source  Skiing: idle ↔ skiing — the crossed upright skis tip over, lie parallel and race downhill, a pole trailing and snow kicking up behind. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line } from '../shapes.js';

const O = [12, 12.5];
const ski = 'M 12 20 L 12 7.5 Q 12 5 10 5'; // upright, tip curls left
const DOTS = [[3.5, 17.5], [6.5, 19.5], [2.5, 21]];
const parts = {
  ski1: { d: ski, origin: O, rotate: 14, skiing: { rotate: 115, x: 1.7, y: -1.8 } },
  ski2: { d: ski, origin: O, rotate: -14, skiing: { rotate: 115, x: -1.7, y: 3.6 } },
  pole: { d: line(15, 2.5, 10.5, 5.5), draw: 0, opacity: 0, skiing: { draw: 1, opacity: 1 } },
};
DOTS.forEach(([x, y], i) => {
  parts[`d${i}`] = { d: circle(x, y, 0), fill: 1, opacity: 0, skiing: { d: circle(x, y, 0.9), opacity: 1 } };
});

export default registerMorpCon(defineMorpCon({
  name: 'ski',
  title: 'Skiing',
  category: 'fitness',
  tier: 'paid',
  tags: ['ski', 'skiing', 'snow', 'slope', 'winter'],
  states: ['idle', 'skiing'],
  duration: 620,
  parts,
  transitions: {
    'idle>skiing': {
      ski1: { span: 0.8, ease: 'outBack' }, ski2: { delay: 0.05, span: 0.8, ease: 'outBack' },
      pole: { delay: 0.5, span: 0.4, ease: 'out' },
      d0: { delay: 0.6, span: 0.4, ease: 'out' }, d1: { delay: 0.7, span: 0.3, ease: 'out' }, d2: { delay: 0.65, span: 0.35, ease: 'out' },
    },
    'skiing>idle': {
      d0: { span: 0.3 }, d1: { span: 0.3 }, d2: { span: 0.3 },
      pole: { span: 0.35 },
      ski1: { delay: 0.1, span: 0.85, ease: 'outBack' }, ski2: { delay: 0.15, span: 0.85, ease: 'outBack' },
    },
  },
}));
