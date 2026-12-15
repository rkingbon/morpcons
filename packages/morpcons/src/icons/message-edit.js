/** @mc-source  Edit Message: idle ↔ edited — a pencil swings into the bubble, cutting a gap through its corner as the text line shortens. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, polygon } from '../shapes.js';

const bub = (x1, y1, x2, y2, r = 2, t = 4) => {
  // t = 0 folds the tail away into a small chamfered corner, so tailed and plain bubbles morph.
  const [sx, tx, ty, ey] = t > 0 ? [x1 + t, x1, y2 + t, y2 + t] : [x1 + r, x1 + 0.3 * r, y2 - 0.3 * r, y2 - r];
  return `M ${x2} ${y1 + r} L ${x2} ${y2 - r} A ${r} ${r} 0 0 1 ${x2 - r} ${y2} L ${sx} ${y2} L ${tx} ${ty} L ${x1} ${ey} L ${x1} ${y1 + r} A ${r} ${r} 0 0 1 ${x1 + r} ${y1} L ${x2 - r} ${y1} A ${r} ${r} 0 0 1 ${x2} ${y1 + r} Z`;
};

// Pencil from its tip (8.5, 15.5) up to its end at (20, 4).
const pen = polygon([8.5, 15.5], [11.4, 14.86], [21.13, 5.13], [18.87, 2.87], [9.14, 12.6]);
const away = { opacity: 0, rotate: 35, x: 1.5, y: -1.5 };
const on = { opacity: 1, rotate: 0, x: 0, y: 0 };

export default registerMorpCon(defineMorpCon({
  name: 'message-edit',
  title: 'Edit Message',
  category: 'messaging',
  tier: 'paid',
  tags: ['edit message', 'edited', 'correct', 'change', 'chat', 'update'],
  states: ['idle', 'edited'],
  duration: 560,
  parts: {
    cut: { role: 'mask', d: pen, fill: 1, maskWidth: 2.5, origin: [20, 4], ...away, edited: on },
    bubble: { d: bub(3, 3, 21, 17), mask: 'cut' },
    top: { d: line(7, 8.5, 17, 8.5), mask: 'cut', edited: { d: line(7, 8.5, 11.5, 8.5) } },
    bottom: { d: line(7, 12.5, 13, 12.5), mask: 'cut', edited: { d: line(7, 12.5, 7, 12.5), opacity: 0 } },
    pen: { d: pen, origin: [20, 4], ...away, edited: on },
  },
  transitions: {
    'idle>edited': {
      top: { span: 0.5 }, bottom: { span: 0.5 },
      cut: { delay: 0.2, span: 0.8, ease: 'outBack' }, pen: { delay: 0.2, span: 0.8, ease: 'outBack' },
    },
    'edited>idle': { pen: { span: 0.6, ease: 'in' }, cut: { span: 0.6, ease: 'in' }, top: { delay: 0.35, span: 0.65 }, bottom: { delay: 0.4, span: 0.6 } },
  },
}));
