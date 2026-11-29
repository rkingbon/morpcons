/** @mc-source  Comment → added — the two text lines inside the bubble fold into a check. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'comment',
  title: 'Comment',
  category: 'communication',
  tier: 'paid',
  tags: ['comment', 'reply', 'feedback', 'discussion', 'speech bubble', 'chat', 'added', 'note'],
  states: ['idle', 'added'],
  revert: { added: 1600 },
  duration: 520,
  parts: {
    bubble: { d: 'M 7.9 20 A 9 9 0 1 0 4 16.1 L 2 22 Z', origin: [12, 12] },
    top: { d: line(8, 9.5, 16, 9.5), added: { d: line(11, 15, 16.5, 9) } },
    bottom: { d: line(8, 13.5, 13, 13.5), added: { d: line(8, 12, 11, 15) } },
  },
  timing: { top: { ease: 'outBack' }, bottom: { ease: 'outBack' } },
  transitions: {
    'idle>added': { bubble: { pop: 0.08 }, bottom: { delay: 0.1, span: 0.9, ease: 'outBack' } },
  },
}));
