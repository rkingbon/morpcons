/** @mc-source  Money Face: idle → money-eyes — the eye dots give way to dollar signs and a tongue pops out of the grin. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line } from '../shapes.js';

const r2 = (v) => Math.round(v * 100) / 100;
// Two cubic arcs between (cx − w, cy) and (cx + w, cy): `up` lifts the top edge, `down` drops the bottom one.
const lens = (cx, cy, w, up, down = -up, t = 0) => {
  const a = r2(cx - w), b = r2(cx + w), ia = r2(cx - w * (1 - t)), ib = r2(cx + w * (1 - t));
  const top = r2(cy - (up * 4) / 3), bot = r2(cy + (down * 4) / 3);
  return `M ${a} ${r2(cy)} C ${ia} ${top} ${ib} ${top} ${b} ${r2(cy)} C ${ib} ${bot} ${ia} ${bot} ${a} ${r2(cy)} Z`;
};
const dot = (x, y) => lens(x, y, 0.6, 0.6, 0.6);
// Dollar "S" around (x, y), drawn from the top-right end.
const S = (x, y) => {
  const P = (dx, dy) => `${r2(x + dx * 0.8)} ${r2(y + dy * 0.8)}`;
  return `M ${P(1.3, -1.4)} C ${P(0.9, -2.2)} ${P(-1.3, -2.2)} ${P(-1.3, -0.8)} C ${P(-1.3, 0.4)} ${P(1.3, -0.2)} ${P(1.3, 1)} C ${P(1.3, 2.4)} ${P(-1, 2.3)} ${P(-1.4, 1.4)}`;
};
const tongue = (y0, y1, y2) => `M 10.2 ${y0} L 10.2 ${y1} C 10.2 ${y2} 13.8 ${y2} 13.8 ${y1} L 13.8 ${y0}`;
const eye = (x) => ({
  [`dot${x}`]: { d: dot(x, 9.5), fill: 1, origin: [x, 9.5], 'money-eyes': { scale: 0, opacity: 0 } },
  [`s${x}`]: { d: S(x, 9.3), draw: 0, 'money-eyes': { draw: 1 } },
  [`bar${x}`]: { d: line(x, 7, x, 11.6), draw: 0, 'money-eyes': { draw: 1 } },
});

export default registerMorpCon(defineMorpCon({
  name: 'face-money',
  title: 'Money Face',
  category: 'faces',
  tier: 'paid',
  tags: ['money', 'rich', 'greedy', 'dollar', 'profit', 'emoji'],
  states: ['idle', 'money-eyes'],
  duration: 600,
  parts: {
    head: { d: circle(12, 12, 9) },
    ...eye(8.6), ...eye(15.4),
    mouth: { d: lens(12, 14, 4, -2.2, 2.2, 0.3), 'money-eyes': { d: lens(12, 14.5, 4.2, -0.9, 0.9, 0.3) } },
    tongue: { d: tongue(15.3, 15.3, 15.3), opacity: 0, 'money-eyes': { d: tongue(15.3, 16.8, 19.2), opacity: 1 } },
  },
  transitions: {
    'idle>money-eyes': {
      'dot8.6': { span: 0.25 }, 'dot15.4': { span: 0.25 },
      's8.6': { delay: 0.15, span: 0.55, ease: 'out' }, 's15.4': { delay: 0.2, span: 0.55, ease: 'out' },
      'bar8.6': { delay: 0.45, span: 0.3, ease: 'out' }, 'bar15.4': { delay: 0.5, span: 0.3, ease: 'out' },
      mouth: { delay: 0.3, span: 0.4 },
      tongue: { delay: 0.5, span: 0.5, ease: 'outBack' },
    },
    'money-eyes>idle': {
      tongue: { span: 0.35 }, mouth: { delay: 0.25, span: 0.5, ease: 'outBack' },
      's8.6': { span: 0.4 }, 's15.4': { span: 0.4 }, 'bar8.6': { span: 0.25 }, 'bar15.4': { span: 0.25 },
      'dot8.6': { delay: 0.4, span: 0.4, ease: 'outBack' }, 'dot15.4': { delay: 0.4, span: 0.4, ease: 'outBack' },
    },
  },
}));
