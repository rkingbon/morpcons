/** @mc-source  Split File: whole ↔ split — a dashed cut line runs across the page and the top and bottom halves pull apart. */
import { defineMorpCon, registerMorpCon } from '../core.js';

const top = (dy) =>
  `M 5 12 L 5 ${5 + dy} A 2 2 0 0 1 7 ${3 + dy} L 14 ${3 + dy} L 19 ${8 + dy} L 19 12`;
const bottom = (dy) => `M 5 12 L 5 ${19 + dy} A 2 2 0 0 0 7 ${21 + dy} L 17 ${21 + dy} A 2 2 0 0 0 19 ${19 + dy} L 19 12`;
const fold = (dy) => `M 14 ${3 + dy} L 14 ${6.5 + dy} A 1.5 1.5 0 0 0 15.5 ${8 + dy} L 19 ${8 + dy}`;
const dashes = (y) => [5, 9, 13, 17].map((x) => `M ${x} ${y} L ${x + 2} ${y}`).join(' ');
// halves: each side edge ends at the cut; in the split state the cut edge moves with its half
const half = (fn, dy, y) => fn(dy).replace(/12/g, String(y));

export default registerMorpCon(defineMorpCon({
  name: 'file-split',
  title: 'Split File',
  category: 'documents',
  tier: 'paid',
  tags: ['split', 'separate', 'extract pages', 'divide', 'pdf'],
  states: ['whole', 'split'],
  duration: 680,
  parts: {
    top: { d: half(top, 0, 12), split: { d: half(top, -1, 10.5) } },
    fold: { d: fold(0), split: { d: fold(-1) } },
    bottom: { d: half(bottom, 0, 12), split: { d: half(bottom, 1, 13.5) } },
    cutT: { d: dashes(12), draw: 0, split: { d: dashes(10.5), draw: 1 } },
    cutB: { d: dashes(12), draw: 0, split: { d: dashes(13.5), draw: 1 } },
  },
  transitions: {
    'whole>split': {
      cutT: { span: 0.5, ease: 'linear' },
      cutB: { span: 0.5, ease: 'linear' },
      top: { delay: 0.4, span: 0.6, ease: 'outBack' },
      fold: { delay: 0.4, span: 0.6, ease: 'outBack' },
      bottom: { delay: 0.4, span: 0.6, ease: 'outBack' },
    },
    'split>whole': { cutT: { delay: 0.4, span: 0.6 }, cutB: { delay: 0.4, span: 0.6 }, top: { span: 0.5 }, fold: { span: 0.5 }, bottom: { span: 0.5 } },
  },
}));
