/** @mc-source  Salt Shaker: idle ↔ shaking — the shaker tips over to the left and jiggles while salt grains sprinkle down. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle } from '../shapes.js';

const tilt = { origin: [12, 12], shaking: { rotate: -35 } };
const grain = (x, y) => ({ d: circle(x, y, 0.5), fill: 1, opacity: 0, y: -2.5, shaking: { opacity: 1, y: 0 } });

export default registerMorpCon(defineMorpCon({
  name: 'salt-shaker',
  title: 'Salt Shaker',
  category: 'food',
  tier: 'paid',
  tags: ['salt', 'shaker', 'seasoning', 'pepper', 'spice'],
  states: ['idle', 'shaking'],
  duration: 560,
  parts: {
    cap: { d: 'M 8.5 9 L 8.5 8 C 8.5 5.8 10 4.5 12 4.5 C 14 4.5 15.5 5.8 15.5 8 L 15.5 9', ...tilt },
    body: { d: 'M 8.5 9 L 15.5 9 L 16.2 18 A 1.5 1.5 0 0 1 14.7 19.5 L 9.3 19.5 A 1.5 1.5 0 0 1 7.8 18 Z', ...tilt },
    hole: { d: circle(12, 6.8, 0.8), fill: 1, ...tilt },
    g0: grain(4, 11),
    g1: grain(5.8, 14.3),
    g2: grain(3.8, 17),
  },
  loops: {
    shaking: (t) => {
      const jig = Math.sin(t / 70) * 4;
      const fall = (off) => {
        const p = ((t / 700) + off) % 1;
        return { y: p * 2.5, opacity: 1 - p * p };
      };
      return { cap: { rotate: jig }, body: { rotate: jig }, hole: { rotate: jig }, g0: fall(0), g1: fall(0.33), g2: fall(0.66) };
    },
  },
  transitions: {
    'idle>shaking': {
      cap: { span: 0.6, ease: 'outBack' },
      body: { span: 0.6, ease: 'outBack' },
      hole: { span: 0.6, ease: 'outBack' },
      g0: { delay: 0.45, span: 0.55, ease: 'in' },
      g1: { delay: 0.55, span: 0.45, ease: 'in' },
      g2: { delay: 0.5, span: 0.5, ease: 'in' },
    },
    'shaking>idle': {
      g0: { span: 0.3 },
      g1: { span: 0.3 },
      g2: { span: 0.3 },
      cap: { delay: 0.15, span: 0.85, ease: 'outBack' },
      body: { delay: 0.15, span: 0.85, ease: 'outBack' },
      hole: { delay: 0.15, span: 0.85, ease: 'outBack' },
    },
  },
}));
