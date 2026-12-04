/** @mc-source  Volleyball: idle ↔ spiked — the ball arcs over a rising net and slams down past it, with a spike streak. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, polar } from '../shapes.js';

// ball with three swirl seams from the centre to the rim
const ball = (cx, cy, r) => {
  const k = r / 9;
  const out = { ball: circle(cx, cy, r) };
  [0, 120, 240].forEach((rot, i) => {
    const R = (x, y) => {
      const a = (rot * Math.PI) / 180;
      return `${cx + (x * Math.cos(a) - y * Math.sin(a)) * k} ${cy + (x * Math.sin(a) + y * Math.cos(a)) * k}`;
    };
    out[`seam${i}`] = `M ${R(0, 0)} C ${R(-3.5, -2)} ${R(-4.5, -6)} ${R(-2.6, -8.6)}`;
  });
  return out;
};
const A = ball(12, 12, 9);
const B = ball(16, 15.5, 5);
const BALL = Object.keys(A);
const parts = Object.fromEntries(BALL.map((k) => [k, { d: A[k], origin: [16, 15.5], spiked: { d: B[k], rotate: 120 } }]));
parts.net = { d: line(6, 21, 6, 10), draw: 0, spiked: { draw: 1 } };
parts.tape = { d: line(4, 10, 8, 10), draw: 0, spiked: { draw: 1 } };
parts.streak = { d: line(...polar(16, 15.5, 7.5, -125), ...polar(16, 15.5, 11, -125)), draw: 0, spiked: { draw: 1 } };

const all = (tm) => Object.fromEntries(BALL.map((k) => [k, tm]));

export default registerMorpCon(defineMorpCon({
  name: 'volleyball',
  title: 'Volleyball',
  category: 'fitness',
  tier: 'paid',
  tags: ['volleyball', 'ball', 'net', 'beach', 'spike'],
  states: ['idle', 'spiked'],
  duration: 620,
  parts,
  transitions: {
    'idle>spiked': {
      net: { span: 0.5, ease: 'out' },
      tape: { delay: 0.3, span: 0.4, ease: 'out' },
      ...all({ delay: 0.15, span: 0.75, ease: 'in' }),
      streak: { delay: 0.6, span: 0.4, ease: 'out' },
    },
    'spiked>idle': {
      streak: { span: 0.3 },
      tape: { span: 0.3 },
      net: { delay: 0.1, span: 0.5 },
      ...all({ delay: 0.2, span: 0.8, ease: 'outBack' }),
    },
  },
}));
