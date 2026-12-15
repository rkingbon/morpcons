/** @mc-source  Multiply: idle ↔ multiplied — the plus rotates 45 degrees into a times sign with a small bounce. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line } from '../shapes.js';

const C = [12, 12];

export default registerMorpCon(defineMorpCon({
  name: 'multiply',
  title: 'Multiply',
  category: 'math',
  tier: 'free',
  tags: ['multiply', 'times', 'product', 'operator', 'x'],
  states: ['idle', 'multiplied'],
  duration: 520,
  parts: {
    v: { d: line(12, 5, 12, 19), origin: C, multiplied: { rotate: 45, scale: 0.92 } },
    h: { d: line(5, 12, 19, 12), origin: C, multiplied: { rotate: 45, scale: 0.92 } },
  },
  timing: {
    v: { span: 1, ease: 'outBack', pop: 0.08 },
    h: { span: 1, ease: 'outBack', pop: 0.08 },
  },
}));
