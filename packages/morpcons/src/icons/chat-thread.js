/** @mc-source  Chat Thread: collapsed ↔ expanded — a stack of bubbles deals out into a message with two indented replies under it. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { rect } from '../shapes.js';

const bub = (x1, y1, x2, y2, r = 2, t = 4) => {
  // t = 0 folds the tail away into a small chamfered corner, so tailed and plain bubbles morph.
  const [sx, tx, ty, ey] = t > 0 ? [x1 + t, x1, y2 + t, y2 + t] : [x1 + r, x1 + 0.3 * r, y2 - 0.3 * r, y2 - r];
  return `M ${x2} ${y1 + r} L ${x2} ${y2 - r} A ${r} ${r} 0 0 1 ${x2 - r} ${y2} L ${sx} ${y2} L ${tx} ${ty} L ${x1} ${ey} L ${x1} ${y1 + r} A ${r} ${r} 0 0 1 ${x1 + r} ${y1} L ${x2 - r} ${y1} A ${r} ${r} 0 0 1 ${x2} ${y1 + r} Z`;
};

const b1 = { collapsed: bub(2, 2, 16, 12, 2.5, 3), expanded: bub(2, 2, 17, 8, 2.5, 2) };
const b2 = { collapsed: rect(5, 5, 14, 10, 2), expanded: rect(7, 11, 15, 4, 2) };
const b3 = { collapsed: rect(8, 8, 14, 10, 2), expanded: rect(7, 18, 11, 4, 2) };
const ease = { span: 0.75, ease: 'outBack' };

export default registerMorpCon(defineMorpCon({
  name: 'chat-thread',
  title: 'Chat Thread',
  category: 'messaging',
  tier: 'paid',
  tags: ['thread', 'replies', 'chat', 'conversation', 'discussion'],
  states: ['collapsed', 'expanded'],
  duration: 600,
  parts: {
    // Each card hides the parts of the cards stacked behind it.
    over1: { role: 'mask', d: b1.collapsed, fill: 1, maskWidth: 2, expanded: { d: b1.expanded } },
    over12: { role: 'mask', d: b1.collapsed + ' ' + b2.collapsed, fill: 1, maskWidth: 2, expanded: { d: b1.expanded + ' ' + b2.expanded } },
    b3: { d: b3.collapsed, mask: 'over12', expanded: { d: b3.expanded } },
    b2: { d: b2.collapsed, mask: 'over1', expanded: { d: b2.expanded } },
    b1: { d: b1.collapsed, expanded: { d: b1.expanded } },
  },
  transitions: {
    'collapsed>expanded': {
      b1: { span: 0.6 }, over1: { span: 0.6 },
      b2: { delay: 0.1, ...ease }, over12: { delay: 0.1, ...ease },
      b3: { delay: 0.25, ...ease },
    },
    'expanded>collapsed': {
      b3: { span: 0.7 }, b2: { delay: 0.1, span: 0.7 }, over12: { delay: 0.1, span: 0.7 },
      b1: { delay: 0.2, span: 0.8 }, over1: { delay: 0.2, span: 0.8 },
    },
  },
}));
