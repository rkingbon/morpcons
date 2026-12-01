/** @mc-source  Asterisk: idle ↔ spinning — the six arms tick round a sixth of a turn at a time, pulsing on each step. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, polar } from '../shapes.js';

const arm = (deg) => {
  const [x1, y1] = polar(12, 12, 8.5, deg);
  const [x2, y2] = polar(12, 12, 8.5, deg + 180);
  return line(x1, y1, x2, y2);
};
const STEP = 900; // ms per sixth of a turn
const easeInOut = (p) => (p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2);

const arms = { a0: arm(-90), a1: arm(-30), a2: arm(30) };

export default registerMorpCon(defineMorpCon({
  name: 'asterisk',
  title: 'Asterisk',
  category: 'type',
  tier: 'free',
  tags: ['asterisk', 'required', 'footnote', 'wildcard', 'star', 'mandatory'],
  states: ['idle', 'spinning'],
  duration: 560,
  parts: Object.fromEntries(Object.entries(arms).map(([k, d]) => [k, { d, spinning: { rotate: 60 } }])),
  timing: Object.fromEntries(Object.keys(arms).map((k) => [k, { ease: 'outBack' }])),
  transitions: {
    'idle>spinning': Object.fromEntries(Object.keys(arms).map((k) => [k, { ease: 'outBack', pop: 0.12 }])),
  },
  loops: {
    spinning: (t) => {
      const step = Math.floor(t / STEP);
      const q = Math.min(1, (t % STEP) / (STEP * 0.55));
      const rotate = 60 * (step + easeInOut(q));
      const scale = 1 + 0.08 * Math.sin(q * Math.PI);
      return Object.fromEntries(Object.keys(arms).map((k) => [k, { rotate, scale }]));
    },
  },
}));
