/** @mc-source  Bathtub: empty → full — water rises in the tub with a gentle ripple and bubbles float up above the rim. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line } from '../shapes.js';

const tub = 'M 2.5 11 L 21.5 11 L 21.5 13.5 C 21.5 16.8 19.2 18.5 16 18.5 L 8 18.5 C 4.8 18.5 2.5 16.8 2.5 13.5 Z';
const wave = (y, a) => `M 6 ${y} C 8 ${y - a} 10 ${y + a} 12 ${y} C 14 ${y - a} 16 ${y + a} 18 ${y}`;
const bubbles = [[11.5, 7, 1.6], [15.5, 4.8, 1.1], [17.5, 8, 0.8]];

export default registerMorpCon(defineMorpCon({
  name: 'bathtub',
  title: 'Bathtub',
  category: 'household',
  tier: 'paid',
  tags: ['bathtub', 'bath', 'bathroom', 'relax', 'soak'],
  states: ['empty', 'full'],
  duration: 680,
  parts: {
    tub: { d: tub },
    legL: { d: line(6, 18.5, 5, 21) },
    legR: { d: line(18, 18.5, 19, 21) },
    tap: { d: 'M 4.5 11 L 4.5 5 C 4.5 3.9 5.4 3 6.5 3 C 7.6 3 8.5 3.9 8.5 5' },
    water: { d: wave(15.5, 0), draw: 0, full: { d: wave(14.5, 0.8), draw: 1 } },
    ...Object.fromEntries(bubbles.map(([x, y, r], i) => [`b${i}`, { d: circle(x, y, r), origin: [x, y], scale: 0, opacity: 0, y: 3, full: { scale: 1, opacity: 1, y: 0 } }])),
  },
  loops: {
    full: (t) => Object.fromEntries(bubbles.map((_, i) => [`b${i}`, { y: -0.5 * Math.sin(t / 300 + i * 2) }])),
  },
  transitions: {
    'empty>full': {
      water: { span: 0.6, ease: 'out' },
      b0: { delay: 0.45, span: 0.5, ease: 'outBack' }, b1: { delay: 0.55, span: 0.45, ease: 'outBack' }, b2: { delay: 0.6, span: 0.4, ease: 'outBack' },
    },
    'full>empty': { b0: { span: 0.35 }, b1: { span: 0.35 }, b2: { span: 0.35 }, water: { delay: 0.2, span: 0.7, ease: 'in' } },
  },
}));
