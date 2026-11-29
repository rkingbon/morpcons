/** @mc-source  Add → Added — the plus strokes swing into a check. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'add',
  title: 'Add',
  category: 'actions',
  tier: 'free',
  tags: ['add', 'plus', 'new', 'create', 'added', 'check', 'done'],
  states: ['idle', 'added'],
  revert: { added: 1600 },
  duration: 460,
  parts: {
    vertical: { d: line(12, 5, 12, 19), added: { d: line(5, 12.5, 9.5, 17) } },
    horizontal: { d: line(5, 12, 19, 12), added: { d: line(9.5, 17, 19, 7) } },
  },
  timing: { vertical: { ease: 'outBack' }, horizontal: { delay: 0.06, span: 0.94, ease: 'outBack' } },
}));
