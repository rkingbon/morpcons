/** @mc-source  Thread: collapsed ↔ expanded — the bubble shrinks to the top, a thread line hooks down its left and its two text lines drop out below as indented reply bubbles. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { rect } from '../shapes.js';

const bub = (x1, y1, x2, y2, r = 2, t = 4) => {
  // t = 0 folds the tail away into a small chamfered corner, so tailed and plain bubbles morph.
  const [sx, tx, ty, ey] = t > 0 ? [x1 + t, x1, y2 + t, y2 + t] : [x1 + r, x1 + 0.3 * r, y2 - 0.3 * r, y2 - r];
  return `M ${x2} ${y1 + r} L ${x2} ${y2 - r} A ${r} ${r} 0 0 1 ${x2 - r} ${y2} L ${sx} ${y2} L ${tx} ${ty} L ${x1} ${ey} L ${x1} ${y1 + r} A ${r} ${r} 0 0 1 ${x1 + r} ${y1} L ${x2 - r} ${y1} A ${r} ${r} 0 0 1 ${x2} ${y1 + r} Z`;
};

export default registerMorpCon(defineMorpCon({
  name: 'thread',
  title: 'Thread',
  category: 'messaging',
  tier: 'free',
  tags: ['thread', 'replies', 'discussion', 'nested', 'conversation', 'slack'],
  states: ['collapsed', 'expanded'],
  duration: 580,
  parts: {
    main: { d: bub(3, 3, 21, 17, 2.5, 4), expanded: { d: bub(3, 2.5, 21, 8.5, 2.5, 0) } },
    spine: { d: 'M 5.5 11.5 L 5.5 17 A 2 2 0 0 0 7.5 19 L 8 19', draw: 0, expanded: { draw: 1 } },
    r1: { d: rect(7, 8.5, 10, 0, 0), expanded: { d: rect(10, 12, 11, 2, 1) } },
    r2: { d: rect(7, 12.5, 6, 0, 0), expanded: { d: rect(10, 18, 8, 2, 1) } },
  },
  transitions: {
    'collapsed>expanded': {
      main: { span: 0.6 },
      spine: { delay: 0.3, span: 0.7, ease: 'out' },
      r1: { delay: 0.15, span: 0.75, ease: 'outBack' },
      r2: { delay: 0.25, span: 0.75, ease: 'outBack' },
    },
    'expanded>collapsed': { spine: { span: 0.45 }, r1: { span: 0.7 }, r2: { span: 0.7 }, main: { delay: 0.2, span: 0.8, ease: 'outBack' } },
  },
}));
