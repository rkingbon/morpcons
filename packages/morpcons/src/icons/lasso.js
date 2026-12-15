/** @mc-source  Lasso Select: idle → selecting → selected — the solid loop breaks into dashes around a point, then closes solid with the knot pulled tight. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { blob, circle } from '../shapes.js';

// Loop: an ellipse that leaves a gap for the knot at its lower left.
const CX = 12, CY = 9.5, RX = 9, RY = 6.5;
const A0 = 150, A1 = 465; // loop runs clockwise from A0 to A1 degrees
const N = 6;
const at = (deg) => {
  const a = (deg * Math.PI) / 180;
  return [CX + RX * Math.cos(a), CY + RY * Math.sin(a)];
};
// one piece of the loop: open curve through 4 points between angles a and b
const piece = (a, b) => blob([0, 1, 2, 3].map((i) => at(a + ((b - a) * i) / 3)), { closed: false });
const slot = (A1 - A0) / N;

const dashes = {};
for (let i = 0; i < N; i++) {
  const a = A0 + i * slot;
  const solid = piece(a, a + slot);
  const dashed = piece(a + slot * 0.22, a + slot * 0.78);
  dashes[`l${i}`] = { d: solid, selecting: { d: dashed }, selected: { d: solid } };
}

export default registerMorpCon(defineMorpCon({
  name: 'lasso',
  title: 'Lasso Select',
  category: 'cursors',
  tier: 'free',
  tags: ['lasso', 'select', 'freehand', 'selection', 'loop', 'tool'],
  states: ['idle', 'selecting', 'selected'],
  duration: 560,
  parts: {
    ...dashes,
    knot: { d: circle(5.5, 16.5, 1.75), origin: [5.5, 16.5], selected: { fill: 1 } },
    tail: { d: blob([[5.5, 18.25], [5.9, 20], [7.5, 21.5]], { closed: false }) },
    target: { d: circle(12, 9.5, 0.5), fill: 1, opacity: 0, selecting: { opacity: 1 }, selected: { opacity: 1 } },
  },
  transitions: {
    'idle>selecting': {
      ...Object.fromEntries(Object.keys(dashes).map((k, i) => [k, { delay: i * 0.05, span: 0.7 }])),
      target: { delay: 0.4, span: 0.6, pop: 0.6 },
    },
    'selecting>selected': {
      ...Object.fromEntries(Object.keys(dashes).map((k, i) => [k, { delay: i * 0.06, span: 0.6, ease: 'out' }])),
      knot: { delay: 0.55, span: 0.45, pop: 0.35 },
    },
    'selected>idle': { knot: { span: 0.5 }, target: { delay: 0.2, span: 0.5 } },
  },
}));
