/** @mc-source  Compressed File: packed ↔ extracted — the zipper teeth down the page part from the top and the page widens. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, rect } from '../shapes.js';

const PAGE = (w) => {
  const l = 12 - 7 * w;
  const r = 12 + 7 * w;
  return `M ${r - 5} 3 L ${l + 2} 3 A 2 2 0 0 0 ${l} 5 L ${l} 19 A 2 2 0 0 0 ${l + 2} 21 L ${r - 2} 21 A 2 2 0 0 0 ${r} 19 L ${r} 8 Z`;
};
const FOLD = (w) => {
  const r = 12 + 7 * w;
  return `M ${r - 5} 3 L ${r - 5} 6.5 A 1.5 1.5 0 0 0 ${r - 3.5} 8 L ${r} 8`;
};
const tooth = (x, y, dx) => ({ d: line(x, y, x, y + 1), extracted: { x: dx } });

export default registerMorpCon(defineMorpCon({
  name: 'file-compressed',
  title: 'Compressed File',
  category: 'documents',
  tier: 'paid',
  tags: ['zip', 'compressed', 'archive file', 'rar', 'extract'],
  states: ['packed', 'extracted'],
  duration: 600,
  parts: {
    page: { d: PAGE(1), extracted: { d: PAGE(1.12) } },
    fold: { d: FOLD(1), extracted: { d: FOLD(1.12) } },
    t1: tooth(9, 5.5, -1.4),
    t2: tooth(11, 7.5, 1.4),
    t3: tooth(9, 9.5, -1.4),
    t4: tooth(11, 11.5, 1.4),
    tab: { d: rect(8, 14.5, 4, 4, 1), extracted: { y: 1 } },
  },
  timing: {
    page: { delay: 0.35, span: 0.65, ease: 'outBack' },
    fold: { delay: 0.35, span: 0.65, ease: 'outBack' },
    t1: { span: 0.5, ease: 'outBack' },
    t2: { delay: 0.08, span: 0.5, ease: 'outBack' },
    t3: { delay: 0.16, span: 0.5, ease: 'outBack' },
    t4: { delay: 0.24, span: 0.5, ease: 'outBack' },
    tab: { delay: 0.2, span: 0.6, ease: 'outBack' },
  },
}));
