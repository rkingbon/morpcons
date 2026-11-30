/** @mc-source  Note: empty → written — lines write onto the sticky note one by one. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'note',
  title: 'Note',
  category: 'documents',
  tier: 'paid',
  tags: ['note', 'sticky note', 'memo', 'write', 'text', 'notes', 'written', 'jot'],
  states: ['empty', 'written'],
  duration: 680,
  parts: {
    paper: { d: 'M 15 3 L 5 3 A 2 2 0 0 0 3 5 L 3 19 A 2 2 0 0 0 5 21 L 19 21 A 2 2 0 0 0 21 19 L 21 9 Z' },
    fold: { d: 'M 15 3 L 15 7 A 2 2 0 0 0 17 9 L 21 9' },
    l1: { d: line(7, 8, 11, 8), draw: 0, written: { draw: 1 } },
    l2: { d: line(7, 12, 17, 12), draw: 0, written: { draw: 1 } },
    l3: { d: line(7, 16, 14, 16), draw: 0, written: { draw: 1 } },
  },
  transitions: {
    'empty>written': {
      l1: { span: 0.25, ease: 'linear' },
      l2: { delay: 0.28, span: 0.38, ease: 'linear' },
      l3: { delay: 0.7, span: 0.3, ease: 'linear' },
    },
    'written>empty': { l3: { span: 0.4 }, l2: { delay: 0.15, span: 0.45 }, l1: { delay: 0.3, span: 0.45 }, paper: { delay: 0.6, span: 0.4, pop: 0.03 } },
  },
}));
