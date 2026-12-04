/** @mc-source  Basketball: idle ↔ bouncing — the ball shrinks and lifts, a floor line draws in, and the ball keeps bouncing on it. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line } from '../shapes.js';

// ball outline + seams for a ball of radius r centered at (cx, cy)
const seams = (cx, cy, r) => {
  const k = r / 9;
  const P = (x, y) => `${cx + x * k} ${cy + y * k}`;
  return {
    ball: circle(cx, cy, r),
    v: line(cx, cy - r, cx, cy + r),
    h: line(cx - r, cy, cx + r, cy),
    l: `M ${P(-6.4, -6.4)} C ${P(-2.6, -2.6)} ${P(-2.6, 2.6)} ${P(-6.4, 6.4)}`,
    r: `M ${P(6.4, -6.4)} C ${P(2.6, -2.6)} ${P(2.6, 2.6)} ${P(6.4, 6.4)}`,
  };
};
const A = seams(12, 12, 9);
const B = seams(12, 9, 6.5);
const BALL = Object.keys(A);

const parts = Object.fromEntries(BALL.map((k) => [k, { d: A[k], bouncing: { d: B[k] } }]));
parts.floor = { d: line(5, 20.5, 19, 20.5), draw: 0, bouncing: { draw: 1 } };

const all = (tm) => Object.fromEntries(BALL.map((k) => [k, tm]));

export default registerMorpCon(defineMorpCon({
  name: 'basketball',
  title: 'Basketball',
  category: 'fitness',
  tier: 'free',
  tags: ['basketball', 'ball', 'hoop', 'nba', 'sport'],
  states: ['idle', 'bouncing'],
  duration: 560,
  parts,
  loops: {
    // |sin| gives a sharp contact at the floor and a soft top
    bouncing: (t) => all({ y: 4 * (1 - Math.abs(Math.sin(t / 230))) }),
  },
  transitions: {
    'idle>bouncing': {
      ...all({ span: 0.75, ease: 'outBack' }),
      floor: { delay: 0.3, span: 0.7, ease: 'out' },
    },
    'bouncing>idle': {
      floor: { span: 0.4 },
      ...all({ delay: 0.1, span: 0.9, ease: 'outBack' }),
    },
  },
}));
