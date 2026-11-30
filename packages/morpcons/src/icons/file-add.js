/** @mc-source  New File: idle → added — the plus on the page swings into a check. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'file-add',
  title: 'New File',
  category: 'documents',
  tier: 'free',
  tags: ['file', 'add', 'new file', 'document', 'create', 'page', 'added', 'plus'],
  states: ['idle', 'added'],
  revert: { added: 1600 },
  duration: 480,
  parts: {
    page: { d: 'M 14 3 L 7 3 A 2 2 0 0 0 5 5 L 5 19 A 2 2 0 0 0 7 21 L 17 21 A 2 2 0 0 0 19 19 L 19 8 Z', origin: [12, 21] },
    fold: { d: 'M 14 3 L 14 6.5 A 1.5 1.5 0 0 0 15.5 8 L 19 8' },
    vertical: { d: line(12, 11, 12, 17), added: { d: line(8.8, 14.4, 11, 16.6) } },
    horizontal: { d: line(9, 14, 15, 14), added: { d: line(11, 16.6, 15.4, 12) } },
  },
  timing: { vertical: { ease: 'outBack' }, horizontal: { delay: 0.06, span: 0.94, ease: 'outBack' } },
  transitions: { 'idle>added': { page: { pop: 0.05, delay: 0.3, span: 0.7 } } },
}));
