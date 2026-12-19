/** @mc-source  Active Speaker: idle ↔ speaking — sound arcs ripple out beside the person's head and keep pulsing. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { arc as arcPath, circle } from '../shapes.js';

const O = [9, 7];

export default registerMorpCon(defineMorpCon({
  name: 'user-speaking',
  title: 'Active Speaker',
  category: 'people',
  tier: 'paid',
  tags: ['speaking', 'active speaker', 'talking', 'voice', 'call', 'meeting'],
  states: ['idle', 'speaking'],
  duration: 560,
  parts: {
    head: { d: circle(9, 7, 4) },
    body: { d: 'M 2 21 L 2 19 A 4 4 0 0 1 6 15 L 12 15 A 4 4 0 0 1 16 19 L 16 21' },
    w1: { d: arcPath(9, 7, 6.5, -32, 32), origin: O, draw: 0, opacity: 0, speaking: { draw: 1, opacity: 1 } },
    w2: { d: arcPath(9, 7, 10.5, -30, 30), origin: O, draw: 0, opacity: 0, speaking: { draw: 1, opacity: 1 } },
  },
  timing: {
    w1: { span: 0.55, ease: 'out' },
    w2: { delay: 0.3, span: 0.6, ease: 'out' },
  },
  loops: {
    speaking: (t) => {
      const p = (t / 900) % 1;
      return { w1: { opacity: 0.55 + 0.45 * Math.cos(p * Math.PI * 2) }, w2: { opacity: 0.55 + 0.45 * Math.cos((p - 0.25) * Math.PI * 2) } };
    },
  },
}));
