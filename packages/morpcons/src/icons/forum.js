/** @mc-source  Forum: idle ↔ new-post — the two stacked bubbles shrink and shift up as a new third bubble slides in below. */
import { defineMorpCon, registerMorpCon } from '../core.js';

// Rounded bubble with a corner tail at the bottom-left, or bottom-right when mirrored.
const bub = (x1, y1, x2, y2, t, mx = false, r = 2) => {
  const X = (x) => (mx ? x1 + x2 - x : x);
  const s = mx ? 0 : 1;
  return `M ${X(x2)} ${y1 + r} L ${X(x2)} ${y2 - r} A ${r} ${r} 0 0 ${s} ${X(x2 - r)} ${y2} L ${X(x1 + t)} ${y2} L ${X(x1)} ${y2 + t} ` +
    `L ${X(x1)} ${y1 + r} A ${r} ${r} 0 0 ${s} ${X(x1 + r)} ${y1} L ${X(x2 - r)} ${y1} A ${r} ${r} 0 0 ${s} ${X(x2)} ${y1 + r} Z`;
};
const ease = { span: 0.65, ease: 'outBack' };

export default registerMorpCon(defineMorpCon({
  name: 'forum',
  title: 'Forum',
  category: 'community',
  tier: 'paid',
  tags: ['forum', 'discussion', 'board', 'community', 'topics', 'threads'],
  states: ['idle', 'new-post'],
  duration: 680,
  parts: {
    b1: { d: bub(2, 2.5, 15, 10, 2.5), 'new-post': { d: bub(2, 1.5, 15, 6, 1.8) } },
    b2: { d: bub(9, 12.5, 22, 19.5, 2.5, true), 'new-post': { d: bub(9, 8.5, 22, 13, 1.8, true) } },
    b3: { d: bub(2, 15.5, 15, 20, 1.8), opacity: 0, y: 5, 'new-post': { opacity: 1, y: 0 } },
  },
  transitions: {
    'idle>new-post': { b1: { span: 0.55 }, b2: { delay: 0.08, span: 0.55 }, b3: { delay: 0.35, ...ease } },
    'new-post>idle': { b3: { span: 0.4, ease: 'in' }, b2: { delay: 0.25, ...ease }, b1: { delay: 0.3, ...ease } },
  },
}));
