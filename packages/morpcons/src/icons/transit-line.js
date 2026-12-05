/** @mc-source  Transit Line: idle ↔ active — the stops light up one after another along the line, then a train pulse keeps running through them. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line } from '../shapes.js';

const R = 2.3;
const A = [4.8, 17.7], B = [11, 11.5], C = [19.2, 11.5];
const d = R * Math.SQRT1_2;

export default registerMorpCon(defineMorpCon({
  name: 'transit-line',
  title: 'Transit Line',
  category: 'maps',
  tier: 'paid',
  tags: ['transit', 'metro', 'subway', 'line', 'stops'],
  states: ['idle', 'active'],
  duration: 600,
  parts: {
    track: { d: `${line(A[0] + d, A[1] - d, B[0] - d, B[1] + d)} ${line(B[0] + R, B[1], C[0] - R, C[1])}` },
    s0: { d: circle(...A, R), origin: A, active: { fill: 1 } },
    s1: { d: circle(...B, R), origin: B, active: { fill: 1 } },
    s2: { d: circle(...C, R), origin: C, active: { fill: 1 } },
  },
  loops: {
    active: (t) => {
      const p = (t % 1800) / 1800;
      const bump = (c) => ({ scale: 1 + 0.14 * Math.max(0, 1 - Math.abs(p - c) * 6) });
      return { s0: bump(0.2), s1: bump(0.45), s2: bump(0.7) };
    },
  },
  transitions: {
    'idle>active': { s0: { span: 0.4, pop: 0.15 }, s1: { delay: 0.3, span: 0.4, pop: 0.15 }, s2: { delay: 0.6, span: 0.4, pop: 0.15 } },
    'active>idle': { s2: { span: 0.4 }, s1: { delay: 0.2, span: 0.4 }, s0: { delay: 0.4, span: 0.4 } },
  },
}));
