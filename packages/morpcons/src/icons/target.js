/** @mc-source  Target: idle ↔ locked — the corner brackets snap in, the crosshair tightens and a dot pops in the center. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, poly } from '../shapes.js';

// corner bracket with its corner at (c, c), mirrored per quadrant (sx, sy = ±1)
const bracket = (c, arm, sx, sy) => {
  const p = (x, y) => [12 + sx * (x - 12), 12 + sy * (y - 12)];
  return poly(p(c, c + arm), p(c, c), p(c + arm, c));
};
const corners = { tl: [1, 1], tr: [-1, 1], br: [-1, -1], bl: [1, -1] };
const brackets = {};
for (const [k, [sx, sy]] of Object.entries(corners)) {
  brackets[k] = { d: bracket(2.5, 3.5, sx, sy), locked: { d: bracket(5, 3, sx, sy) } };
}
const ticks = {
  tN: { d: line(12, 3, 12, 6.5), locked: { d: line(12, 7, 12, 8), opacity: 0 } },
  tS: { d: line(12, 21, 12, 17.5), locked: { d: line(12, 17, 12, 16), opacity: 0 } },
  tW: { d: line(3, 12, 6.5, 12), locked: { d: line(7, 12, 8, 12), opacity: 0 } },
  tE: { d: line(21, 12, 17.5, 12), locked: { d: line(17, 12, 16, 12), opacity: 0 } },
};

export default registerMorpCon(defineMorpCon({
  name: 'target',
  title: 'Target',
  category: 'geometry',
  tier: 'paid',
  tags: ['target', 'focus', 'crosshair', 'aim', 'lock on', 'goal', 'locked', 'scope'],
  states: ['idle', 'locked'],
  duration: 500,
  parts: {
    ring: { d: circle(12, 12, 5.5), locked: { d: circle(12, 12, 4) } },
    dot: { d: circle(12, 12, 0.4), fill: 1, scale: 0, locked: { scale: 1 } },
    ...ticks,
    ...brackets,
  },
  timing: {
    ...Object.fromEntries(Object.keys(brackets).map((k) => [k, { delay: 0.15, span: 0.6, ease: 'outBack' }])),
    ...Object.fromEntries(Object.keys(ticks).map((k) => [k, { span: 0.5 }])),
  },
  transitions: {
    'idle>locked': { ring: { span: 0.6, ease: 'outBack' }, dot: { delay: 0.55, span: 0.45, ease: 'out', pop: 0.6 } },
    'locked>idle': {
      dot: { span: 0.3 },
      ...Object.fromEntries(Object.keys(brackets).map((k) => [k, { span: 0.6, ease: 'inOut' }])),
      ...Object.fromEntries(Object.keys(ticks).map((k) => [k, { delay: 0.3, span: 0.7, ease: 'out' }])),
    },
  },
}));
