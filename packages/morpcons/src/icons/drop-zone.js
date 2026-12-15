/** @mc-source  Drop Zone: empty → hovered → dropped — a file drops into the dashed area, the dashes close up and a check lands. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, poly } from '../shapes.js';

const X0 = 3, X1 = 21, R = 3, M = 12;
// rounded corner piece of the area with arm length a past the curve (k: 1 TL, 2 TR, 3 BR, 4 BL)
const corner = (k, a) => {
  const c = [[X0, X0], [X1, X0], [X1, X1], [X0, X1]][k - 1];
  const sx = k === 1 || k === 4 ? 1 : -1;
  const sy = k <= 2 ? 1 : -1;
  return `M ${c[0]} ${c[1] + sy * (R + a)} L ${c[0]} ${c[1] + sy * R} ` +
    `Q ${c[0]} ${c[1]} ${c[0] + sx * R} ${c[1]} L ${c[0] + sx * (R + a)} ${c[1]}`;
};
const mid = (s) => ({ t: line(M - 1.5, X0, M + 1.5, X0), b: line(M - 1.5, X1, M + 1.5, X1), l: line(X0, M - 1.5, X0, M + 1.5), r: line(X1, M - 1.5, X1, M + 1.5) })[s];

// small document with a folded corner, top-left at (x, y)
const doc = (x, y) =>
  `M ${x + 4} ${y} L ${x} ${y} L ${x} ${y + 8} L ${x + 6} ${y + 8} L ${x + 6} ${y + 2} L ${x + 4} ${y} L ${x + 4} ${y + 2} L ${x + 6} ${y + 2}`;

const frame = {};
const closeUp = {};
const openUp = {};
[1, 2, 3, 4].forEach((k, i) => {
  frame[`c${k}`] = { d: corner(k, 1.5), dropped: { d: corner(k, M - X0 - R) } };
  closeUp[`c${k}`] = { delay: i * 0.05, span: 0.6 };
  openUp[`c${k}`] = { delay: 0.2 + i * 0.05, span: 0.6 };
});
['t', 'r', 'b', 'l'].forEach((s) => { frame[`m${s}`] = { d: mid(s) }; });

export default registerMorpCon(defineMorpCon({
  name: 'drop-zone',
  title: 'Drop Zone',
  category: 'cursors',
  tier: 'paid',
  tags: ['drop zone', 'drag and drop', 'upload', 'drop', 'file', 'area'],
  states: ['empty', 'hovered', 'dropped'],
  duration: 560,
  revert: { dropped: 1800 },
  parts: {
    ...frame,
    stem: { d: line(12, 7.5, 12, 15.5), hovered: { d: line(12, 13.5, 12, 15.5), opacity: 0 }, dropped: { d: line(12, 13.5, 12, 15.5), opacity: 0 } },
    head: { d: poly([8.5, 12.5], [12, 16], [15.5, 12.5]), hovered: { d: poly([9.5, 14.5], [12, 17], [14.5, 14.5]), opacity: 0 }, dropped: { d: poly([9.5, 14.5], [12, 17], [14.5, 14.5]), opacity: 0 } },
    file: { d: doc(9, 2), opacity: 0, hovered: { d: doc(9, 8), opacity: 1 }, dropped: { d: doc(9, 9.5), opacity: 0 } },
    check: { d: poly([8, 12.5], [10.8, 15.3], [16, 9.5]), draw: 0, dropped: { draw: 1 } },
  },
  transitions: {
    'empty>hovered': {
      stem: { span: 0.45, ease: 'in' },
      head: { span: 0.45, ease: 'in' },
      file: { delay: 0.25, span: 0.75, ease: 'outBack' },
    },
    'hovered>dropped': {
      file: { span: 0.4, ease: 'in' },
      ...closeUp,
      check: { delay: 0.45, span: 0.55, ease: 'out', pop: 0.15 },
    },
    'dropped>empty': {
      check: { span: 0.4 },
      ...openUp,
      stem: { delay: 0.35, span: 0.65, ease: 'out' },
      head: { delay: 0.35, span: 0.65, ease: 'outBack' },
    },
    'hovered>empty': {
      file: { span: 0.45 },
      stem: { delay: 0.3, span: 0.7, ease: 'out' },
      head: { delay: 0.3, span: 0.7, ease: 'outBack' },
    },
  },
}));
