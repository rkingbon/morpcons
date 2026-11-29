/** @mc-source  Reply ↔ Reply all — a second arrowhead splits off the first. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { poly } from '../shapes.js';

const curve = (x) => `M ${20 + x * 0.25} 18 L ${20 + x * 0.25} 16 A 4 4 0 0 0 ${16 + x * 0.25} 12 L ${4 + x} 12`;
const head = (x) => poly([9 + x, 17], [4 + x, 12], [9 + x, 7]);

export default registerMorpCon(defineMorpCon({
  name: 'reply',
  title: 'Reply',
  category: 'actions',
  tier: 'paid',
  tags: ['reply', 'reply all', 'respond', 'answer', 'email', 'message', 'back'],
  states: ['reply', 'reply-all'],
  duration: 460,
  parts: {
    curve: { d: curve(0), 'reply-all': { d: curve(4) } },
    head: { d: head(0), 'reply-all': { d: head(4) } },
    head2: { d: head(0), opacity: 0, 'reply-all': { d: head(-1), opacity: 1 } },
  },
  timing: {
    curve: { ease: 'outBack' },
    head: { ease: 'outBack' },
    head2: { ease: 'outBack' },
  },
  transitions: {
    'reply>reply-all': { head2: { delay: 0.1, span: 0.9 } },
    'reply-all>reply': { head2: { span: 0.8 } },
  },
}));
