/** @mc-source  Encrypted Chat: plain ↔ encrypted — the text lines retract into masked dots and a small lock drops into the bubble's corner, cutting a clean gap. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, rect } from '../shapes.js';

const bub = (x1, y1, x2, y2, r = 2, t = 4) => {
  // t = 0 folds the tail away into a small chamfered corner, so tailed and plain bubbles morph.
  const [sx, tx, ty, ey] = t > 0 ? [x1 + t, x1, y2 + t, y2 + t] : [x1 + r, x1 + 0.3 * r, y2 - 0.3 * r, y2 - r];
  return `M ${x2} ${y1 + r} L ${x2} ${y2 - r} A ${r} ${r} 0 0 1 ${x2 - r} ${y2} L ${sx} ${y2} L ${tx} ${ty} L ${x1} ${ey} L ${x1} ${y1 + r} A ${r} ${r} 0 0 1 ${x1 + r} ${y1} L ${x2 - r} ${y1} A ${r} ${r} 0 0 1 ${x2} ${y1 + r} Z`;
};

const shackle = 'M 16.5 15 L 16.5 13 A 2 2 0 0 1 20.5 13 L 20.5 15';
const body = rect(15, 15, 7, 6, 1.5);
const drop = { opacity: 0, y: -4 };
const landed = { opacity: 1, y: 0 };
const dots = {};
[6.5, 10, 13.5].forEach((x, i) => {
  dots[`dot${i}`] = { d: circle(x, 10, 1), fill: 1, origin: [x, 10], scale: 0, opacity: 0, encrypted: { scale: 1, opacity: 1 } };
});

export default registerMorpCon(defineMorpCon({
  name: 'chat-encrypted',
  title: 'Encrypted Chat',
  category: 'messaging',
  tier: 'paid',
  tags: ['encrypted chat', 'e2ee', 'secure messaging', 'private', 'lock', 'signal'],
  states: ['plain', 'encrypted'],
  duration: 600,
  parts: {
    cut: { role: 'mask', d: body + ' ' + shackle, fill: 1, maskWidth: 2.5, ...drop, encrypted: landed },
    bubble: { d: bub(3, 3, 21, 17), mask: 'cut' },
    top: { d: line(7, 8, 17, 8), encrypted: { d: line(7, 8, 7, 8), opacity: 0 } },
    bottom: { d: line(7, 12, 13, 12), encrypted: { d: line(7, 12, 7, 12), opacity: 0 } },
    ...dots,
    shackle: { d: shackle, ...drop, encrypted: landed },
    body: { d: body, ...drop, encrypted: landed },
  },
  transitions: {
    'plain>encrypted': {
      top: { span: 0.4, ease: 'in' }, bottom: { span: 0.4, ease: 'in' },
      dot0: { delay: 0.2, span: 0.45, ease: 'outBack' }, dot1: { delay: 0.28, span: 0.45, ease: 'outBack' }, dot2: { delay: 0.36, span: 0.45, ease: 'outBack' },
      cut: { delay: 0.35, span: 0.65, ease: 'outBack' }, shackle: { delay: 0.35, span: 0.65, ease: 'outBack' }, body: { delay: 0.35, span: 0.65, ease: 'outBack' },
    },
    'encrypted>plain': {
      cut: { span: 0.45 }, shackle: { span: 0.45 }, body: { span: 0.45 },
      dot0: { span: 0.4 }, dot1: { span: 0.4 }, dot2: { span: 0.4 },
      top: { delay: 0.35, span: 0.65, ease: 'out' }, bottom: { delay: 0.4, span: 0.6, ease: 'out' },
    },
  },
}));
