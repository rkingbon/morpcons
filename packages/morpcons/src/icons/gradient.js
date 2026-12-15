/** @mc-source  Gradient: linear ↔ radial — the fading bands bend round into concentric rings. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { rect } from '../shapes.js';

// A zero-width rect is a straight band; a rect with r = w / 2 = h / 2 is a ring. Same builder, so they morph.
const bar = (x) => rect(x, 6.5, 0, 11, 0);
const ring = (r) => rect(12 - r, 12 - r, 2 * r, 2 * r, r);

export default registerMorpCon(defineMorpCon({
  name: 'gradient',
  title: 'Gradient',
  category: 'creative',
  tier: 'free',
  tags: ['gradient', 'blend', 'fill', 'color'],
  states: ['linear', 'radial'],
  duration: 620,
  parts: {
    box: { d: rect(3, 3, 18, 18, 3) },
    b1: { d: bar(7.5), radial: { d: ring(1.25), fill: 1 } },
    b2: { d: bar(12), opacity: 0.65, radial: { d: ring(4), opacity: 0.65 } },
    b3: { d: bar(16.5), opacity: 0.35, radial: { d: ring(6.75), opacity: 0.35 } },
  },
  transitions: {
    'linear>radial': {
      b1: { span: 0.8, ease: 'inOut' },
      b2: { delay: 0.1, span: 0.8, ease: 'inOut' },
      b3: { delay: 0.2, span: 0.8, ease: 'inOut' },
    },
    'radial>linear': {
      b3: { span: 0.8, ease: 'inOut' },
      b2: { delay: 0.1, span: 0.8, ease: 'inOut' },
      b1: { delay: 0.2, span: 0.8, ease: 'inOut' },
    },
  },
}));
