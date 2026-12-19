/** @mc-source  Paperless: paper ↔ digital — the sheet of paper narrows and its folded corner rounds off into a phone with a leaf on screen. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { blob, line } from '../shapes.js';

const f = (n) => Math.round(n * 1000) / 1000;
// Outline with four corners drawn as cubics: `cut` (top-right) is straight when `fold` is true.
function sheet(x0, y0, x1, y1, r, cut) {
  const k = 0.5523 * r;
  const tr = cut > 0
    ? `L ${f(x1 - cut)} ${y0} C ${f(x1 - cut)} ${y0} ${x1} ${f(y0 + cut)} ${x1} ${f(y0 + cut)}`
    : `L ${f(x1 - r)} ${y0} C ${f(x1 - r + k)} ${y0} ${x1} ${f(y0 + r - k)} ${x1} ${f(y0 + r)}`;
  return [
    `M ${f(x0 + r)} ${y0}`, tr,
    `L ${x1} ${f(y1 - r)} C ${x1} ${f(y1 - r + k)} ${f(x1 - r + k)} ${y1} ${f(x1 - r)} ${y1}`,
    `L ${f(x0 + r)} ${y1} C ${f(x0 + r - k)} ${y1} ${x0} ${f(y1 - r + k)} ${x0} ${f(y1 - r)}`,
    `L ${x0} ${f(y0 + r)} C ${x0} ${f(y0 + r - k)} ${f(x0 + r - k)} ${y0} ${f(x0 + r)} ${y0} Z`,
  ].join(' ');
}
const LEAF = blob([[10, 13.5, 0], [10.4, 10], [14.6, 8.4, 0], [14.2, 12]]);

export default registerMorpCon(defineMorpCon({
  name: 'paperless',
  title: 'Paperless',
  category: 'ecology',
  tier: 'paid',
  tags: ['paperless', 'digital', 'ebill', 'save', 'trees'],
  states: ['paper', 'digital'],
  duration: 760,
  parts: {
    outline: { d: sheet(5, 2.5, 19, 21.5, 0.8, 4.5), digital: { d: sheet(7, 2.5, 17, 21.5, 2.4, 0) } },
    fold: { d: 'M 14.5 2.5 L 14.5 7 L 19 7', digital: { d: 'M 16 3.5 L 16 3.5 L 16 3.5', opacity: 0 } },
    text1: { d: line(8.5, 11, 15.5, 11), digital: { d: line(12, 11, 12, 11), opacity: 0 } },
    text2: { d: line(8.5, 14.5, 15.5, 14.5), digital: { d: line(12, 14.5, 12, 14.5), opacity: 0 } },
    text3: { d: line(8.5, 18, 12.5, 18), digital: { d: line(10.5, 18.5, 13.5, 18.5) } },
    leaf: { d: LEAF, origin: [12, 11], scale: 0, digital: { scale: 1 } },
  },
  timing: { outline: { span: 0.7, ease: 'inOut' }, fold: { span: 0.5 }, text1: { span: 0.4 }, text2: { delay: 0.1, span: 0.4 } },
  transitions: {
    'paper>digital': { text3: { span: 0.7 }, leaf: { delay: 0.6, span: 0.4, ease: 'outBack' } },
    'digital>paper': { leaf: { span: 0.3 }, text1: { delay: 0.4, span: 0.5 }, text2: { delay: 0.5, span: 0.5 }, fold: { delay: 0.4, span: 0.5 } },
  },
}));
