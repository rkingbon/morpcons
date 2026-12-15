/** @mc-source  Crosshair: idle ↔ locked — the four arms slide in on the target and a centre dot locks on. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line } from '../shapes.js';

// arm along direction (dx, dy) between distances a and b from the centre
const arm = (dx, dy, a, b) => line(12 + dx * a, 12 + dy * a, 12 + dx * b, 12 + dy * b);
const dirs = { n: [0, -1], e: [1, 0], s: [0, 1], w: [-1, 0] };
const arms = {};
for (const [k, [dx, dy]] of Object.entries(dirs)) {
  arms[k] = { d: arm(dx, dy, 4.5, 9.5), locked: { d: arm(dx, dy, 3.5, 7) } };
}

export default registerMorpCon(defineMorpCon({
  name: 'crosshair',
  title: 'Crosshair',
  category: 'cursors',
  tier: 'free',
  tags: ['crosshair', 'precision', 'aim', 'cursor', 'select', 'pick'],
  states: ['idle', 'locked'],
  duration: 480,
  parts: {
    ring: { d: circle(12, 12, 9.5), opacity: 0, locked: { d: circle(12, 12, 7), opacity: 1 } },
    ...arms,
    dot: { d: circle(12, 12, 0.01), opacity: 0, fill: 1, locked: { opacity: 1 } },
  },
  transitions: {
    'idle>locked': {
      ...Object.fromEntries(Object.keys(arms).map((k) => [k, { span: 0.6, ease: 'outBack' }])),
      ring: { span: 0.7, ease: 'out' },
      dot: { delay: 0.55, span: 0.45, pop: 0.6 },
    },
    'locked>idle': {
      dot: { span: 0.3 },
      ring: { delay: 0.1, span: 0.6, ease: 'in' },
      ...Object.fromEntries(Object.keys(arms).map((k) => [k, { delay: 0.15, span: 0.7 }])),
    },
  },
}));
