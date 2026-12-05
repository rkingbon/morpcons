/** @mc-source  Ceiling Light: off ↔ on — the pendant sways on its cord, the bulb fills and glow lines radiate below. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, polar } from '../shapes.js';

const P = [12, 2];
const glow = (a) => {
  const [x1, y1] = polar(12, 14, 5, a);
  const [x2, y2] = polar(12, 14, 7.5, a);
  return { d: line(x1, y1, x2, y2), origin: P, draw: 0, opacity: 0, on: { draw: 1, opacity: 1 } };
};

export default registerMorpCon(defineMorpCon({
  name: 'chandelier',
  title: 'Ceiling Light',
  category: 'household',
  tier: 'paid',
  tags: ['ceiling', 'light', 'chandelier', 'pendant', 'lighting'],
  states: ['off', 'on'],
  duration: 640,
  parts: {
    cord: { d: line(12, 2, 12, 7), origin: P },
    dome: { d: 'M 5 14 C 5 9.6 8 7 12 7 C 16 7 19 9.6 19 14 Z', origin: P },
    bulb: { d: 'M 10 14 A 2 2 0 0 0 14 14', origin: P, on: { fill: 1 } },
    g0: glow(135),
    g1: glow(90),
    g2: glow(45),
  },
  loops: {
    on: (t) => {
      const r = 2 * Math.sin(t / 520);
      return { cord: { rotate: r }, dome: { rotate: r }, bulb: { rotate: r }, g0: { rotate: r }, g1: { rotate: r }, g2: { rotate: r } };
    },
  },
  transitions: {
    'off>on': {
      cord: { wiggle: 5 }, dome: { wiggle: 5 }, bulb: { wiggle: 5 },
      g0: { delay: 0.3, span: 0.6, ease: 'out', wiggle: 5 },
      g1: { delay: 0.35, span: 0.6, ease: 'out', wiggle: 5 },
      g2: { delay: 0.4, span: 0.6, ease: 'out', wiggle: 5 },
    },
    'on>off': { g0: { span: 0.5 }, g1: { span: 0.5 }, g2: { span: 0.5 }, bulb: { delay: 0.2, span: 0.6 } },
  },
}));
