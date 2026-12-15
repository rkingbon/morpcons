/** @mc-source  Select All: none ↔ all — the dashed frame closes into a solid outline and the content fills. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, rect } from '../shapes.js';

const X0 = 3.5, X1 = 20.5, R = 3, M = 12;
// rounded corner piece with arm length a past the curve (k: 1 TL, 2 TR, 3 BR, 4 BL)
const corner = (k, a) => {
  const c = [[X0, X0], [X1, X0], [X1, X1], [X0, X1]][k - 1];
  const sx = k === 1 || k === 4 ? 1 : -1;
  const sy = k <= 2 ? 1 : -1;
  // vertical arm end → curve → horizontal arm end
  return `M ${c[0]} ${c[1] + sy * (R + a)} L ${c[0]} ${c[1] + sy * R} ` +
    `Q ${c[0]} ${c[1]} ${c[0] + sx * R} ${c[1]} L ${c[0] + sx * (R + a)} ${c[1]}`;
};
const mid = (side, len) => {
  const h = len / 2;
  if (side === 't') return line(M - h, X0, M + h, X0);
  if (side === 'b') return line(M - h, X1, M + h, X1);
  if (side === 'l') return line(X0, M - h, X0, M + h);
  return line(X1, M - h, X1, M + h);
};

const parts = {};
const tm = {};
[1, 2, 3, 4].forEach((k, i) => {
  parts[`c${k}`] = { d: corner(k, 1), all: { d: corner(k, M - X0 - R) } };
  tm[`c${k}`] = { delay: i * 0.05, span: 0.6, ease: 'inOut' };
});
['t', 'r', 'b', 'l'].forEach((s, i) => {
  parts[`m${s}`] = { d: mid(s, 2), all: { d: mid(s, 2) } };
});

export default registerMorpCon(defineMorpCon({
  name: 'select-all',
  title: 'Select All',
  category: 'cursors',
  tier: 'paid',
  tags: ['select all', 'all', 'selection', 'everything', 'check all', 'bulk'],
  states: ['none', 'all'],
  duration: 560,
  parts: {
    ...parts,
    content: { d: rect(8.5, 8.5, 7, 7, 1.5), all: { fill: 1 } },
  },
  transitions: {
    'none>all': { ...tm, content: { delay: 0.5, span: 0.5, pop: 0.2 } },
    'all>none': { content: { span: 0.4 }, ...Object.fromEntries(Object.keys(tm).map((k) => [k, { delay: 0.2, span: 0.7 }])) },
  },
}));
