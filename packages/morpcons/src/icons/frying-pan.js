/** @mc-source  Frying Pan: idle ↔ sizzling — the pan jiggles on its handle and sizzle lines spring up above it. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { blob, line } from '../shapes.js';

const sizzle = (x) => ({
  d: blob([[x, 9.5], [x + 0.9, 8], [x, 6.5], [x + 0.9, 5]], { closed: false }),
  draw: 0, y: 2, sizzling: { draw: 1, y: 0 },
});

export default registerMorpCon(defineMorpCon({
  name: 'frying-pan',
  title: 'Frying Pan',
  category: 'food',
  tier: 'paid',
  tags: ['pan', 'frying', 'skillet', 'cook', 'sizzle'],
  states: ['idle', 'sizzling'],
  duration: 560,
  parts: {
    pan: { d: 'M 2.5 12.5 L 16.5 12.5 L 15.6 15.6 A 2.5 2.5 0 0 1 13.2 17.5 L 5.8 17.5 A 2.5 2.5 0 0 1 3.4 15.6 Z', origin: [21.5, 12.5] },
    handle: { d: line(16.5, 12.5, 21.5, 12.5), origin: [21.5, 12.5] },
    s0: sizzle(5.5),
    s1: sizzle(9),
    s2: sizzle(12.5),
  },
  loops: {
    sizzling: (t) => ({
      s0: { y: Math.sin(t / 120) * 0.5 },
      s1: { y: Math.sin(t / 120 + 2) * 0.5 },
      s2: { y: Math.sin(t / 120 + 4) * 0.5 },
    }),
  },
  transitions: {
    'idle>sizzling': {
      pan: { span: 0.7, shake: 0.9 },
      handle: { span: 0.7, shake: 0.9 },
      s0: { delay: 0.3, span: 0.5, ease: 'outBack' },
      s1: { delay: 0.4, span: 0.5, ease: 'outBack' },
      s2: { delay: 0.5, span: 0.5, ease: 'outBack' },
    },
    'sizzling>idle': {
      s0: { span: 0.45 },
      s1: { delay: 0.1, span: 0.45 },
      s2: { delay: 0.2, span: 0.45 },
    },
  },
}));
