/** @mc-source  Smudge: idle ↔ smudging — a fingertip drags along the line and leaves a soft smear behind it. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { blob, line } from '../shapes.js';

// Fingertip drawn pointing down in local coordinates (tip centre at 0,0, radius 3, open towards the top),
// then rotated so it reaches in from the top right.
const r3 = (n) => Math.round(n * 1000) / 1000;
function place(pts, deg, [cx, cy]) {
  const a = (deg * Math.PI) / 180;
  return pts.map(([x, y]) => [r3(cx + x * Math.cos(a) - y * Math.sin(a)), r3(cy + x * Math.sin(a) + y * Math.cos(a))]);
}
const R = 3.5;
const K = 0.5523 * R;
const fingerPath = (deg, c) => {
  const p = place([[-R, -11], [-R, 0], [-R, K], [-K, R], [0, R], [K, R], [R, K], [R, 0], [R, -11]], deg, c);
  return `M ${p[0][0]} ${p[0][1]} L ${p[1][0]} ${p[1][1]} C ${p[2][0]} ${p[2][1]} ${p[3][0]} ${p[3][1]} ${p[4][0]} ${p[4][1]} C ${p[5][0]} ${p[5][1]} ${p[6][0]} ${p[6][1]} ${p[7][0]} ${p[7][1]} L ${p[8][0]} ${p[8][1]}`;
};
const IDLE = [-35, [7.5, 13]];
const RUB = [-28, [14, 13]];

export default registerMorpCon(defineMorpCon({
  name: 'smudge',
  title: 'Smudge',
  category: 'creative',
  tier: 'paid',
  tags: ['smudge', 'blend', 'finger', 'soften'],
  states: ['idle', 'smudging'],
  duration: 600,
  parts: {
    stroke: { d: line(3, 19.5, 21, 19.5), smudging: { d: line(16, 19.5, 21, 19.5) } },
    smear: {
      d: blob([[3, 19.5], [6, 19.5], [9, 19.5], [13, 19.5]], { closed: false }),
      opacity: 0,
      smudging: { d: blob([[3, 20.5], [6, 19], [9, 20.3], [13, 19.3]], { closed: false }), opacity: 0.45 },
    },
    finger: { d: fingerPath(...IDLE), smudging: { d: fingerPath(...RUB) } },
  },
  loops: {
    smudging: (t) => {
      const s = Math.sin(t / 260) * 0.8;
      return { finger: { x: s } };
    },
  },
  transitions: {
    'idle>smudging': {
      finger: { span: 0.8, ease: 'inOut' },
      stroke: { span: 0.8, ease: 'inOut' },
      smear: { delay: 0.15, span: 0.85, ease: 'out' },
    },
    'smudging>idle': {
      smear: { span: 0.5 },
      stroke: { delay: 0.2, span: 0.8 },
      finger: { delay: 0.1, span: 0.9, ease: 'outBack' },
    },
  },
}));
