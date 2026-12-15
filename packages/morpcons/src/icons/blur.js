/** @mc-source  Blur: sharp ↔ blurred — the crisp ring shrinks to a solid core while fading halo rings spread out around it. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'blur',
  title: 'Blur',
  category: 'creative',
  tier: 'paid',
  tags: ['blur', 'soften', 'effect', 'focus'],
  states: ['sharp', 'blurred'],
  duration: 560,
  parts: {
    halo2: { d: circle(12, 12, 8), opacity: 0, blurred: { d: circle(12, 12, 9), opacity: 0.25 } },
    halo1: { d: circle(12, 12, 8), opacity: 0, blurred: { d: circle(12, 12, 6), opacity: 0.55 } },
    core: { d: circle(12, 12, 8), blurred: { d: circle(12, 12, 3), fill: 1 } },
  },
  timing: {
    core: { span: 0.7, ease: 'inOut' },
    halo1: { delay: 0.15, span: 0.85, ease: 'out' },
    halo2: { delay: 0.25, span: 0.75, ease: 'out' },
  },
  transitions: {
    'blurred>sharp': {
      halo2: { span: 0.6 },
      halo1: { span: 0.7 },
      core: { delay: 0.2, span: 0.8, ease: 'outBack' },
    },
  },
}));
