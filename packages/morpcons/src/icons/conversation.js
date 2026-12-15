/** @mc-source  Conversation: idle ↔ new — the bubble shrinks to the top left as a second bubble slides out behind it, and both bob once. */
import { defineMorpCon, registerMorpCon } from '../core.js';

// Speech bubble with its tail at the bottom left (Lucide message-square geometry when t = 4).
const bub = (x1, y1, x2, y2, r = 2, t = 4) =>
  `M ${x2} ${y1 + r} L ${x2} ${y2 - r} A ${r} ${r} 0 0 1 ${x2 - r} ${y2} L ${x1 + t} ${y2} L ${x1} ${y2 + t} L ${x1} ${y1 + r} A ${r} ${r} 0 0 1 ${x1 + r} ${y1} L ${x2 - r} ${y1} A ${r} ${r} 0 0 1 ${x2} ${y1 + r} Z`;
// The reply bubble behind, tail at the bottom right, open where the front bubble covers it.
const back = 'M 18 9 L 20 9 A 2 2 0 0 1 22 11 L 22 22 L 18 18 L 12 18 A 2 2 0 0 1 10 16 L 10 15';

export default registerMorpCon(defineMorpCon({
  name: 'conversation',
  title: 'Conversation',
  category: 'messaging',
  tier: 'free',
  tags: ['conversation', 'chat', 'messages', 'dialog', 'talk', 'discussion'],
  states: ['idle', 'new'],
  duration: 560,
  parts: {
    front: { d: bub(3, 3, 21, 17), new: { d: bub(2, 2, 14, 11) } },
    back: { d: back, origin: [16, 15], opacity: 0, x: -5, y: -5, scale: 0.7, new: { opacity: 1, x: 0, y: 0, scale: 1 } },
  },
  transitions: {
    'idle>new': {
      front: { span: 0.6, ease: 'inOut', hop: 0.8 },
      back: { delay: 0.3, span: 0.7, ease: 'outBack', hop: 1 },
    },
    'new>idle': {
      back: { span: 0.5, ease: 'in' },
      front: { delay: 0.25, span: 0.75, ease: 'outBack' },
    },
  },
}));
