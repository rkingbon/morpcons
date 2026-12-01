/** @mc-source  Mind Map: collapsed ↔ expanded — the plus in the centre bubble spins away as four branches sprout to small corner nodes. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, polar } from '../shapes.js';

const C = [12, 12];
const NODES = [[5, 5], [19, 5], [19, 19], [5, 19]];
const NR = 2.2;

const parts = {
  hub: { d: circle(C[0], C[1], 6.5), expanded: { d: circle(C[0], C[1], 3) } },
  plusH: { d: line(9, 12, 15, 12), origin: C, expanded: { rotate: 90, scale: 0, opacity: 0 } },
  plusV: { d: line(12, 9, 12, 15), origin: C, expanded: { rotate: 90, scale: 0, opacity: 0 } },
};
const timing = { 'collapsed>expanded': { hub: { span: 0.5 }, plusH: { span: 0.4 }, plusV: { span: 0.4 } }, 'expanded>collapsed': {} };
NODES.forEach(([x, y], i) => {
  const a = (Math.atan2(y - C[1], x - C[0]) * 180) / Math.PI;
  const [x1, y1] = polar(C[0], C[1], 3 + 1.8, a);
  const d = Math.hypot(x - C[0], y - C[1]);
  const [x2, y2] = polar(C[0], C[1], d - NR - 1.8, a);
  parts[`branch${i}`] = { d: line(x1, y1, x2, y2), draw: 0, expanded: { draw: 1 } };
  parts[`node${i}`] = { d: circle(x, y, NR), origin: [x, y], scale: 0, expanded: { scale: 1 } };
  timing['collapsed>expanded'][`branch${i}`] = { delay: 0.25 + i * 0.07, span: 0.4, ease: 'out' };
  timing['collapsed>expanded'][`node${i}`] = { delay: 0.45 + i * 0.07, span: 0.34, ease: 'outBack' };
  timing['expanded>collapsed'][`node${i}`] = { delay: i * 0.05, span: 0.35, ease: 'in' };
  timing['expanded>collapsed'][`branch${i}`] = { delay: 0.15 + i * 0.05, span: 0.4 };
});
timing['expanded>collapsed'].hub = { delay: 0.45, span: 0.55, ease: 'outBack' };
timing['expanded>collapsed'].plusH = { delay: 0.5, span: 0.5, ease: 'out' };
timing['expanded>collapsed'].plusV = { delay: 0.5, span: 0.5, ease: 'out' };

export default registerMorpCon(defineMorpCon({
  name: 'mind-map',
  title: 'Mind Map',
  category: 'learning',
  tier: 'paid',
  tags: ['mind map', 'brainstorm', 'ideas', 'concept map', 'diagram'],
  states: ['collapsed', 'expanded'],
  duration: 620,
  parts,
  transitions: timing,
}));
