/** @mc-source  Cache: cold ↔ warm — the bolt charges solid with a flash and the disk layers glow from the bottom up. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { polygon } from '../shapes.js';

const bolt = polygon([18.5, 9], [14.5, 15.5], [17.5, 15.5], [16.5, 21], [20.5, 14], [17.5, 14]);

export default registerMorpCon(defineMorpCon({
  name: 'cache',
  title: 'Cache',
  category: 'developer',
  tier: 'paid',
  tags: ['cache', 'fast', 'memory', 'speed', 'redis', 'store'],
  states: ['cold', 'warm'],
  duration: 560,
  parts: {
    cut: { role: 'mask', d: bolt, fill: 1, maskWidth: 2.6 },
    top: { d: 'M 3 5 A 7 2.5 0 0 1 17 5 A 7 2.5 0 0 1 3 5', origin: [10, 5], mask: 'cut' },
    mid: { d: 'M 3 12 A 7 2.5 0 0 0 17 12', origin: [10, 13], mask: 'cut' },
    walls: { d: 'M 3 5 L 3 19 A 7 2.5 0 0 0 17 19 L 17 5', origin: [10, 20], mask: 'cut' },
    bolt: { d: bolt, origin: [17.5, 15], warm: { fill: 1 } },
  },
  transitions: {
    'cold>warm': {
      bolt: { span: 0.45, pop: 0.2, ease: 'out' },
      walls: { delay: 0.3, span: 0.35, pop: 0.05 },
      mid: { delay: 0.45, span: 0.35, pop: 0.06 },
      top: { delay: 0.6, span: 0.35, pop: 0.06 },
    },
    'warm>cold': { bolt: { span: 0.6 } },
  },
}));
