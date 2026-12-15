/** @mc-source  Journey: idle ↔ started — a dot travels from circle A along the dashed line to pin B. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line } from '../shapes.js';

const P = [[7.8, 18.4], [12.5, 18.4], [18, 18], [18, 14.6]];
const at = (t) => {
  const u = 1 - t;
  return [0, 1].map((k) => u * u * u * P[0][k] + 3 * u * u * t * P[1][k] + 3 * u * t * t * P[2][k] + t * t * t * P[3][k]);
};
// three dashes along the curve
const dashes = [0, 0.4, 0.8].map((t0) => {
  const a = at(t0), b = at(t0 + 0.2);
  return line(a[0], a[1], b[0], b[1]);
}).join(' ');
const pin = 'M 18 13 C 16.75 11.85 14.5 9.65 14.5 7 A 3.5 3.5 0 0 1 21.5 7 C 21.5 9.65 19.25 11.85 18 13 Z';
const S = at(0);

export default registerMorpCon(defineMorpCon({
  name: 'journey',
  title: 'Journey',
  category: 'maps',
  tier: 'paid',
  tags: ['journey', 'trip', 'origin', 'destination', 'start'],
  states: ['idle', 'started'],
  duration: 500,
  parts: {
    a: { d: circle(5, 18.4, 2.5), origin: [5, 18.4], started: { fill: 1 } },
    path: { d: dashes },
    b: { d: pin, origin: [18, 13] },
    bdot: { d: circle(18, 7, 1.1), fill: 1 },
    dot: { d: circle(S[0], S[1], 1.3), origin: S, fill: 1, scale: 0, opacity: 0, started: { scale: 1, opacity: 1 } },
  },
  loops: {
    started: (t) => {
      const p = (t % 1800) / 1800;
      const [x, y] = at(p);
      const fade = Math.min(1, p * 10, (1 - p) * 10);
      return { dot: { x: x - S[0], y: y - S[1], opacity: fade } };
    },
  },
  transitions: {
    'idle>started': { a: { span: 0.6, pop: 0.2, ease: 'out' }, dot: { delay: 0.3, span: 0.7, ease: 'outBack' } },
    'started>idle': { dot: { span: 0.4 }, a: { span: 0.6 } },
  },
}));
