/** @mc-source  Endangered Species: safe ↔ at-risk — a warning triangle pops onto the paw print's corner and pulses. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { blob, circle, ellipsePts, line } from '../shapes.js';

// Paw geometry (as in paw.js), scaled toward the top-left to leave a corner for the warning.
const S = 0.82, T = (x, y) => [1.6 + (x - 1.6) * S, 1.6 + (y - 1.6) * S];
const oval = (cx, cy, rx, ry, deg) => {
  const a = (deg * Math.PI) / 180, c = Math.cos(a), s = Math.sin(a);
  return blob(ellipsePts(0, 0, rx, ry, 8).map(([x, y]) => T(cx + x * c - y * s, cy + x * s + y * c)));
};
const PAD = blob([[12, 11.6], [15.4, 13], [17.6, 16.6], [15.8, 19.8], [12, 19.2], [8.2, 19.8], [6.4, 16.6], [8.6, 13]].map(([x, y]) => T(x, y)));
const TOES = [[4.8, 10.6, 1.7, 2.2, -25], [9, 6, 1.8, 2.4, -8], [15, 6, 1.8, 2.4, 8], [19.2, 10.6, 1.7, 2.2, 25]];
const TRI = blob([[17.5, 12.6, 0.15], [22, 21, 0.15], [13, 21, 0.15]]);
const P = [17.5, 18];
const pop = { origin: P, opacity: 0, scale: 0.3, 'at-risk': { opacity: 1, scale: 1 } };

export default registerMorpCon(defineMorpCon({
  name: 'endangered',
  title: 'Endangered Species',
  category: 'ecology',
  tier: 'paid',
  tags: ['endangered', 'species', 'wildlife', 'conservation', 'protect'],
  states: ['safe', 'at-risk'],
  duration: 560,
  parts: {
    m: { role: 'mask', d: TRI, fill: 1, maskWidth: 2.4, ...pop },
    pad: { d: PAD, mask: 'm' },
    ...Object.fromEntries(TOES.map(([cx, cy, rx, ry, deg], i) => [`toe${i}`, { d: oval(cx, cy, rx, ry, deg), mask: 'm' }])),
    tri: { d: TRI, ...pop },
    bar: { d: line(17.5, 16, 17.5, 17.8), ...pop },
    dot: { d: circle(17.5, 19.3, 0.15), ...pop },
  },
  timing: {
    m: { span: 0.6, ease: 'outBack' },
    tri: { span: 0.6, ease: 'outBack' },
    bar: { delay: 0.25, span: 0.6, ease: 'outBack' },
    dot: { delay: 0.35, span: 0.6, ease: 'outBack' },
  },
  loops: {
    'at-risk': (t) => {
      const s = 1 + 0.08 * Math.max(0, Math.sin(t / 180));
      return { tri: { scale: s }, bar: { scale: s }, dot: { scale: s } };
    },
  },
}));
