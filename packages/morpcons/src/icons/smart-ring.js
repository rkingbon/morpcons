/** @mc-source  Smart Ring: idle ↔ tracking — the tilted ring settles lower and a pulse line traces out above it, beating while it tracks. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { blob, ellipsePts, poly } from '../shapes.js';

const outer = (cy) => blob(ellipsePts(12, cy, 8.5, 5.5, 12));
const inner = (cy) => blob(ellipsePts(12, cy - 1.5, 6, 3, 12));

export default registerMorpCon(defineMorpCon({
  name: 'smart-ring',
  title: 'Smart Ring',
  category: 'hardware',
  tier: 'paid',
  tags: ['smart ring', 'wearable', 'ring', 'health', 'tracker', 'sleep'],
  states: ['idle', 'tracking'],
  duration: 560,
  parts: {
    outer: { d: outer(12.5), tracking: { d: outer(15.5) } },
    inner: { d: inner(12.5), tracking: { d: inner(15.5) } },
    sensor: { d: blob(ellipsePts(12, 16.5, 1, 0.6, 6)), fill: 1, opacity: 0, tracking: { d: blob(ellipsePts(12, 19.5, 1, 0.6, 6)), opacity: 1 } },
    pulse: {
      d: poly([3, 5], [8.5, 5], [10.5, 2.5], [13, 7], [15, 5], [21, 5]),
      draw: 0,
      tracking: { draw: 1 },
    },
  },
  transitions: {
    'idle>tracking': {
      outer: { span: 0.5, ease: 'out' },
      inner: { span: 0.5, ease: 'out' },
      sensor: { delay: 0.2, span: 0.4 },
      pulse: { delay: 0.35, span: 0.65, ease: 'inOut' },
    },
    'tracking>idle': { pulse: { span: 0.45 }, sensor: { span: 0.4 }, outer: { delay: 0.3, span: 0.7, ease: 'outBack' }, inner: { delay: 0.3, span: 0.7, ease: 'outBack' } },
  },
  loops: {
    tracking: (t) => ({ sensor: { opacity: 0.5 + 0.5 * Math.cos(t / 260) } }),
  },
}));
