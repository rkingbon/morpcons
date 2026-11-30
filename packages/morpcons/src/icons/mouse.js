/** @mc-source  Mouse click — the left button presses in and fills. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, rect } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'mouse',
  title: 'Mouse Click',
  category: 'hardware',
  tier: 'paid',
  tags: ['mouse', 'click', 'pointer', 'cursor', 'left click', 'input', 'computer', 'clicked'],
  states: ['idle', 'clicked'],
  revert: { clicked: 600 },
  duration: 260,
  parts: {
    body: { d: rect(6, 3, 12, 18, 6) },
    divider: { d: line(12, 10, 18, 10) },
    button: { d: 'M 12 3 L 12 10 L 6 10 L 6 9 A 6 6 0 0 1 12 3 Z', origin: [9, 7], clicked: { fill: 1 } },
  },
  transitions: {
    'idle>clicked': { button: { ease: 'out', pop: -0.12 }, body: { pop: -0.03 } },
    'clicked>idle': { button: { ease: 'inOut' } },
  },
}));
