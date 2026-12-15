/** @mc-source  Caution Tape: idle ↔ stretched — a striped band unrolls diagonally off the roll and across the frame. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line } from '../shapes.js';

const C = [6, 17.5];
const dir = [0.786, -0.618];
const n = [0.618, 0.786];
const S = [C[0] + 3.8 * dir[0], C[1] + 3.8 * dir[1]];
const L = 15.6;
const at = (t, k = 0, s = 0) => [S[0] + dir[0] * (L * t + s) + n[0] * k, S[1] + dir[1] * (L * t + s) + n[1] * k];
const seg = (a, b) => line(a[0], a[1], b[0], b[1]);
const W = 2.1;
const stripe = (t) => ({
  d: seg(at(t, -W, -1.1), at(t, W, 1.1)),
  draw: 0, opacity: 0,
  stretched: { draw: 1, opacity: 1 },
});

export default registerMorpCon(defineMorpCon({
  name: 'caution-tape',
  title: 'Caution Tape',
  category: 'alerts',
  tier: 'paid',
  tags: ['caution', 'warning', 'construction', 'do not cross', 'danger', 'restricted'],
  states: ['idle', 'stretched'],
  duration: 720,
  parts: {
    roll: { d: circle(C[0], C[1], 3.8), origin: C, stretched: { scale: 0.85 } },
    hole: { d: circle(C[0], C[1], 1.6), origin: C, stretched: { scale: 0.85 } },
    edgeA: { d: seg(at(0, -W), at(1, -W)), draw: 0.36, stretched: { draw: 1 } },
    edgeB: { d: seg(at(0, W), at(1, W)), draw: 0.36, stretched: { draw: 1 } },
    end: { d: seg(at(0.36, -W), at(0.36, W)), stretched: { d: seg(at(1, -W), at(1, W)) } },
    s0: { d: seg(at(0.18, -W, -1.1), at(0.18, W, 1.1)) }, s1: stripe(0.45), s2: stripe(0.66), s3: stripe(0.86),
  },
  timing: {
    edgeA: { span: 0.7, ease: 'out' }, edgeB: { span: 0.7, ease: 'out' }, end: { span: 0.7, ease: 'out' },
    roll: { span: 0.7 }, hole: { span: 0.7 },
    s1: { delay: 0.25, span: 0.4, ease: 'out' }, s2: { delay: 0.38, span: 0.4, ease: 'out' }, s3: { delay: 0.5, span: 0.4, ease: 'out' },
  },
  transitions: {
    'stretched>idle': {
      s1: { delay: 0.2, span: 0.3 }, s2: { delay: 0.1, span: 0.3 }, s3: { delay: 0, span: 0.3 },
      edgeA: { delay: 0.25, span: 0.7, ease: 'inOut' }, edgeB: { delay: 0.25, span: 0.7, ease: 'inOut' }, end: { delay: 0.25, span: 0.7, ease: 'inOut' },
    },
  },
}));
