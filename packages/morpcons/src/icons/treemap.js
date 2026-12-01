/** @mc-source  Treemap: split ↔ merged — the divider lines slide until two blocks merge into one bigger block. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, rect } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'treemap',
  title: 'Treemap',
  category: 'data-visuals',
  tier: 'paid',
  tags: ['treemap', 'hierarchy', 'proportion', 'blocks', 'storage'],
  states: ['split', 'merged'],
  duration: 600,
  parts: {
    frame: { d: rect(3, 3, 18, 18, 2.5) },
    // main split between the left column and the right blocks
    v1: { d: line(11, 3, 11, 21), merged: { d: line(12.5, 3, 12.5, 21) } },
    // left column split
    h2: { d: line(3, 14.5, 11, 14.5), merged: { d: line(3, 15.5, 12.5, 15.5) } },
    // right side split
    h1: { d: line(11, 10, 21, 10), merged: { d: line(12.5, 9, 21, 9) } },
    // this divider slides away to the right edge: its two blocks merge
    v2: { d: line(16, 10, 16, 21), merged: { d: line(19, 9, 19, 21), opacity: 0 } },
  },
  transitions: {
    'split>merged': {
      v2: { span: 0.7, ease: 'in' },
      v1: { delay: 0.35, span: 0.65, ease: 'outBack' },
      h1: { delay: 0.35, span: 0.65, ease: 'outBack' },
      h2: { delay: 0.45, span: 0.55, ease: 'outBack' },
    },
    'merged>split': {
      v1: { span: 0.6 },
      h1: { span: 0.6 },
      h2: { span: 0.6 },
      v2: { delay: 0.3, span: 0.7, ease: 'outBack' },
    },
  },
}));
