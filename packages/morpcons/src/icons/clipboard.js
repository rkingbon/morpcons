/** @mc-source  Clipboard → Copied — the text lines clear and a check draws on the board. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, poly, rect } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'clipboard',
  title: 'Clipboard',
  category: 'documents',
  tier: 'paid',
  tags: ['clipboard', 'copy', 'paste', 'copied', 'board', 'done', 'check'],
  states: ['idle', 'copied'],
  revert: { copied: 1600 },
  duration: 520,
  parts: {
    board: { d: 'M 16 4 L 18 4 A 2 2 0 0 1 20 6 L 20 20 A 2 2 0 0 1 18 22 L 6 22 A 2 2 0 0 1 4 20 L 4 6 A 2 2 0 0 1 6 4 L 8 4' },
    clip: { d: rect(8, 2, 8, 4, 1), origin: [12, 4] },
    l1: { d: line(8.5, 11, 15.5, 11), copied: { draw: 0 } },
    l2: { d: line(8.5, 15, 15.5, 15), copied: { draw: 0 } },
    check: { d: poly([8, 14], [11, 17], [16.5, 11]), draw: 0, copied: { draw: 1 } },
  },
  transitions: {
    'idle>copied': {
      l1: { span: 0.35 },
      l2: { delay: 0.08, span: 0.35 },
      clip: { delay: 0.3, span: 0.6, pop: 0.18 },
      check: { delay: 0.35, span: 0.65, ease: 'out', pop: 0.12 },
    },
    'copied>idle': { check: { span: 0.4 }, l1: { delay: 0.35, span: 0.5, ease: 'out' }, l2: { delay: 0.45, span: 0.5, ease: 'out' } },
  },
}));
