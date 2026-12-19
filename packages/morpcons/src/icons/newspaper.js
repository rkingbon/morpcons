/** @mc-source  Newspaper: folded ↔ open — the folded paper opens out wide, revealing the headline bar and a second column. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { rect } from '../shapes.js';

// Lucide-style paper with the rolled back page on the left, spanning x L..R.
const paper = (L, R) =>
  `M ${L + 2} 21 L ${R - 2} 21 A 2 2 0 0 0 ${R} 19 L ${R} 5 A 2 2 0 0 0 ${R - 2} 3 L ${L + 6} 3 A 2 2 0 0 0 ${L + 4} 5 ` +
  `L ${L + 4} 19 A 2 2 0 0 1 ${L} 19 L ${L} 11 A 2 2 0 0 1 ${L + 2} 9 L ${L + 4} 9`;
const rows = (x, w1, w2) => `M ${x} 14 L ${x + w1} 14 M ${x} 17.5 L ${x + w2} 17.5`;

export default registerMorpCon(defineMorpCon({
  name: 'newspaper',
  title: 'Newspaper',
  category: 'documents',
  tier: 'paid',
  tags: ['newspaper', 'news', 'articles', 'press', 'daily'],
  states: ['folded', 'open'],
  duration: 620,
  parts: {
    paper: { d: paper(6, 18), open: { d: paper(2, 22) } },
    head: { d: rect(12.5, 6, 3, 4, 1), open: { d: rect(9.5, 6, 9, 4, 1) } },
    colA: { d: rows(12.5, 3, 2), open: { d: rows(9.5, 3.5, 3.5) } },
    colB: { d: rows(12.5, 3, 2), opacity: 0, open: { d: rows(15, 3.5, 2.5), opacity: 1 } },
  },
  timing: {
    paper: { span: 0.65, ease: 'outBack' },
    head: { delay: 0.1, span: 0.6, ease: 'outBack' },
    colA: { delay: 0.15, span: 0.6, ease: 'out' },
    colB: { delay: 0.3, span: 0.6, ease: 'out' },
  },
  transitions: { 'open>folded': { colB: { delay: 0, span: 0.45 }, paper: { delay: 0.1, span: 0.8, ease: 'inOut' } } },
}));
