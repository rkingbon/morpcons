/** @mc-source  Diff: unified ↔ split — the single sheet divides into two panes and the plus and minus slide into their sides. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, rect } from '../shapes.js';

const sheet = rect(4, 3, 16, 18, 2.5);

export default registerMorpCon(defineMorpCon({
  name: 'diff',
  title: 'Diff',
  category: 'developer',
  tier: 'paid',
  tags: ['diff', 'changes', 'compare', 'patch', 'split', 'unified'],
  states: ['unified', 'split'],
  duration: 560,
  parts: {
    paneL: { d: sheet, split: { d: rect(2.5, 4, 8.5, 16, 2) } },
    paneR: { d: sheet, opacity: 0, split: { d: rect(13, 4, 8.5, 16, 2), opacity: 1 } },
    plusH: { d: line(9, 9, 15, 9), split: { d: line(15.25, 12, 19.25, 12) } },
    plusV: { d: line(12, 6, 12, 12), split: { d: line(17.25, 10, 17.25, 14) } },
    minus: { d: line(9, 16, 15, 16), split: { d: line(4.75, 12, 8.75, 12) } },
  },
  timing: {
    paneL: { span: 0.8 }, paneR: { span: 0.8 },
    plusH: { delay: 0.15, span: 0.85 }, plusV: { delay: 0.15, span: 0.85 }, minus: { delay: 0.15, span: 0.85 },
  },
}));
