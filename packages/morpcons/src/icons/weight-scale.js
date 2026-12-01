/** @mc-source  Weight Scale: idle ↔ weighing — the platform dips under the load and the dial needle sweeps round, settling with a wobble. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { rect } from '../shapes.js';

const P = [12, 12];
const N = [12, 11];

export default registerMorpCon(defineMorpCon({
  name: 'weight-scale',
  title: 'Weight Scale',
  category: 'fitness',
  tier: 'paid',
  tags: ['scale', 'weight', 'bathroom', 'bmi', 'body'],
  states: ['idle', 'weighing'],
  duration: 640,
  parts: {
    body: { d: rect(3, 3, 18, 18, 4), origin: P },
    dial: { d: 'M 6.5 11 A 5.5 5.5 0 0 1 17.5 11 Z', origin: P },
    needle: { d: 'M 12 11 L 12 7.5', origin: N, rotate: -60, weighing: { rotate: 35 } },
  },
  loops: {
    weighing: (t) => ({ needle: { rotate: 2.5 * Math.sin(t / 180) } }),
  },
  transitions: {
    'idle>weighing': {
      body: { span: 0.4, pop: -0.06 },
      dial: { span: 0.4, pop: -0.06 },
      needle: { delay: 0.15, span: 0.85, ease: 'spring' },
    },
    'weighing>idle': { needle: { ease: 'out' } },
  },
}));
