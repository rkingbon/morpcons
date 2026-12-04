/** @mc-source  American Football: idle ↔ thrown — the ball lifts forward along an arc, spinning on its axis, with a trail behind. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line } from '../shapes.js';

// football along the 45° axis, centered at (cx, cy), half-length L
const ball = (cx, cy, L) => {
  const k = L / 7.5;
  const P = (x, y) => `${cx + x * k} ${cy + y * k}`;
  const t = (u, w) => line(cx + (u - w) * k, cy + (-u - w) * k, cx + (u + w) * k, cy + (-u + w) * k);
  return {
    body: `M ${P(-7.5, 7.5)} C ${P(-7.5, -1.5)} ${P(-1.5, -7.5)} ${P(7.5, -7.5)} C ${P(7.5, 1.5)} ${P(1.5, 7.5)} ${P(-7.5, 7.5)} Z`,
    seam: line(cx - 3 * k, cy + 3 * k, cx + 3 * k, cy - 3 * k),
    lace1: t(-1.8, 1),
    lace2: t(0, 1),
    lace3: t(1.8, 1),
  };
};
const A = ball(12, 12, 7.5);
const B = ball(14.5, 9.5, 6);
const BALL = Object.keys(A);
const O = [14.5, 9.5];

const parts = Object.fromEntries(BALL.map((k) => [k, { d: A[k], origin: O, thrown: { d: B[k] } }]));
parts.trail = { d: line(3, 15.5, 5.5, 13), draw: 0, thrown: { draw: 1 } };
parts.trail2 = { d: line(8.5, 21, 11, 18.5), draw: 0, thrown: { draw: 1 } };

const all = (tm) => Object.fromEntries(BALL.map((k) => [k, tm]));

export default registerMorpCon(defineMorpCon({
  name: 'american-football',
  title: 'American Football',
  category: 'fitness',
  tier: 'paid',
  tags: ['football', 'nfl', 'ball', 'throw', 'rugby'],
  states: ['idle', 'thrown'],
  duration: 600,
  parts,
  loops: {
    thrown: (t) => all({ rotate: 4 * Math.sin(t / 140), y: -0.6 * Math.sin(t / 280) }),
  },
  transitions: {
    'idle>thrown': {
      ...all({ span: 0.7, ease: 'outBack', wiggle: 6 }),
      trail: { delay: 0.25, span: 0.6, ease: 'out' },
      trail2: { delay: 0.35, span: 0.6, ease: 'out' },
    },
    'thrown>idle': {
      trail: { span: 0.35 },
      trail2: { span: 0.35 },
      ...all({ delay: 0.1, span: 0.9 }),
    },
  },
}));
