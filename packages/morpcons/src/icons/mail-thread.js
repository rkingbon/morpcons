/** @mc-source  Email Thread: collapsed ↔ expanded — one envelope drops a little and two more fan up behind it into a stack of three. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { poly, rect } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'mail-thread',
  title: 'Email Thread',
  category: 'inbox',
  tier: 'paid',
  tags: ['thread', 'conversation', 'email chain', 'replies', 'expand', 'collapse'],
  states: ['collapsed', 'expanded'],
  duration: 560,
  parts: {
    body: { d: rect(3, 9, 18, 12, 1.8), y: -3, expanded: { y: 0 } },
    flap: { d: poly([3, 11.5], [12, 16.5], [21, 11.5]), y: -3, expanded: { y: 0 } },
    back1: { d: 'M 5 9 L 5 7.5 A 1 1 0 0 1 6 6.5 L 18 6.5 A 1 1 0 0 1 19 7.5 L 19 9', y: 2.5, opacity: 0, expanded: { y: 0, opacity: 1 } },
    back2: { d: 'M 7 6.5 L 7 5 A 1 1 0 0 1 8 4 L 16 4 A 1 1 0 0 1 17 5 L 17 6.5', y: 5, opacity: 0, expanded: { y: 0, opacity: 1 } },
  },
  timing: {
    body: { span: 0.6, ease: 'inOut' },
    flap: { span: 0.6, ease: 'inOut' },
    back1: { delay: 0.2, span: 0.7, ease: 'outBack' },
    back2: { delay: 0.3, span: 0.7, ease: 'outBack' },
  },
}));
