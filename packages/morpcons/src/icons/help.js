/** @mc-source  Help ↔ Close — the "?" hook straightens into one stroke of the X, the dot into the other. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line } from '../shapes.js';

const f = (n) => Math.round(n * 1000) / 1000;
const P = ([x, y]) => `${f(x)} ${f(y)}`;
const curve = (pts) => `M ${P(pts[0])} ` + [1, 4, 7].map((i) => `C ${P(pts[i])} ${P(pts[i + 1])} ${P(pts[i + 2])}`).join(' ');

// "?" hook: arc around (12, 9.8) r 3 from 200° to 360°, then a tail down to (12, 13.6).
const R = 3, C = [12, 9.8];
const at = (a) => [C[0] + R * Math.cos((a * Math.PI) / 180), C[1] + R * Math.sin((a * Math.PI) / 180)];
const ctl = (a, b) => {
  const k = (4 / 3) * Math.tan(((b - a) * Math.PI) / 720) * R;
  const ra = (a * Math.PI) / 180, rb = (b * Math.PI) / 180;
  const p0 = at(a), p1 = at(b);
  return [[p0[0] - k * Math.sin(ra), p0[1] + k * Math.cos(ra)], [p1[0] + k * Math.sin(rb), p1[1] - k * Math.cos(rb)], p1];
};
const hook = curve([at(200), ...ctl(200, 280), ...ctl(280, 360), [15, 11.8], [12, 12.4], [12, 13.8]]);

// the same template as a straight diagonal (9,9) → (15,15)
const L = (t) => [9 + 6 * t, 9 + 6 * t];
const diag = curve([L(0), L(1 / 9), L(2 / 9), L(1 / 3), L(4 / 9), L(5 / 9), L(2 / 3), L(7 / 9), L(8 / 9), L(1)]);

export default registerMorpCon(defineMorpCon({
  name: 'help',
  title: 'Help',
  category: 'alerts',
  tier: 'paid',
  tags: ['help', 'question', 'faq', 'support', 'unknown', 'close', 'dismiss', 'hint'],
  states: ['question', 'close'],
  duration: 480,
  parts: {
    ring: { d: circle(12, 12, 9) },
    hook: { d: hook, close: { d: diag } },
    dot: { d: line(12, 17, 12, 17.2), close: { d: line(15, 9, 9, 15) } },
  },
  timing: { hook: { ease: 'inOut' }, dot: { delay: 0.12, span: 0.88, ease: 'outBack' } },
  transitions: {
    'question>close': { ring: { pop: 0.06 } },
    'close>question': { ring: { pop: 0.06 }, hook: { ease: 'outBack' } },
  },
}));
