/** @mc-source  Package Weight: light ↔ heavy — a bigger box drops onto the scale, the platform dips and the readout bar fills. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, rect } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'package-weight',
  title: 'Package Weight',
  category: 'shipping',
  tier: 'paid',
  tags: ['weight', 'scale', 'kg', 'heavy', 'postage cost'],
  states: ['light', 'heavy'],
  duration: 620,
  parts: {
    scale: { d: rect(3, 15, 18, 6.5, 1.5) },
    bar: { d: line(7, 18.25, 9, 18.25), heavy: { d: line(7, 18.25, 17, 18.25) } },
    box: { d: rect(9, 9, 6, 6, 0.8), heavy: { d: rect(5.5, 3, 13, 12, 1) } },
    tape: { d: line(12, 9, 12, 11), heavy: { d: line(12, 3, 12, 6.5) } },
  },
  transitions: {
    'light>heavy': {
      box: { span: 0.55, ease: 'outBack' }, tape: { span: 0.55, ease: 'outBack' },
      scale: { delay: 0.35, span: 0.4, hop: -0.6 },
      bar: { delay: 0.45, span: 0.55, ease: 'out' },
    },
    'heavy>light': { bar: { span: 0.5 }, box: { delay: 0.2, span: 0.8, ease: 'inOut' }, tape: { delay: 0.2, span: 0.8, ease: 'inOut' } },
  },
}));
