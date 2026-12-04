/** @mc-source  Soccer Ball: idle ↔ kicked — the ball shrinks forward and spins, its pentagon turning, as motion lines trail behind. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, polar, polygon } from '../shapes.js';

const C = [12, 12];
const pent = (r) => polygon(...[0, 1, 2, 3, 4].map((i) => polar(12, 12, r, -90 + i * 72)));
const seam = (i, rp, rc) => line(...polar(12, 12, rp, -90 + i * 72), ...polar(12, 12, rc, -90 + i * 72));
const K = 7 / 9;
const X = 3;

const BALL = { ball: {}, pent: {} };
const parts = {
  ball: { d: circle(12, 12, 9), origin: C, kicked: { d: circle(12, 12, 9 * K), x: X, rotate: 144 } },
  pent: { d: pent(3.4), origin: C, kicked: { d: pent(3.4 * K), x: X, rotate: 144 } },
};
for (let i = 0; i < 5; i++) {
  parts[`seam${i}`] = { d: seam(i, 3.4, 9), origin: C, kicked: { d: seam(i, 3.4 * K, 9 * K), x: X, rotate: 144 } };
  BALL[`seam${i}`] = {};
}
parts.speed1 = { d: line(2.5, 8.5, 5, 8.5), draw: 0, kicked: { draw: 1 } };
parts.speed2 = { d: line(2, 12, 4.5, 12), draw: 0, kicked: { draw: 1 } };
parts.speed3 = { d: line(2.5, 15.5, 5, 15.5), draw: 0, kicked: { draw: 1 } };

const all = (tm) => Object.fromEntries(Object.keys(BALL).map((k) => [k, tm]));

export default registerMorpCon(defineMorpCon({
  name: 'soccer-ball',
  title: 'Soccer Ball',
  category: 'fitness',
  tier: 'free',
  tags: ['soccer', 'football', 'ball', 'sport', 'kick'],
  states: ['idle', 'kicked'],
  duration: 620,
  parts,
  loops: {
    kicked: (t) => all({ rotate: (t / 8) % 72 }),
  },
  transitions: {
    'idle>kicked': {
      ...all({ span: 0.8, ease: 'out' }),
      speed1: { delay: 0.35, span: 0.5, ease: 'out' },
      speed2: { delay: 0.45, span: 0.5, ease: 'out' },
      speed3: { delay: 0.4, span: 0.5, ease: 'out' },
    },
    'kicked>idle': {
      speed1: { span: 0.35 },
      speed2: { span: 0.35 },
      speed3: { span: 0.35 },
      ...all({ delay: 0.15, span: 0.85 }),
    },
  },
}));
