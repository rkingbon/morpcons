/** @mc-source  Bandwidth: low ↔ high — the pipe walls part and one arrow of flow becomes two, which keep streaming. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line } from '../shapes.js';

// an arrow pointing right: shaft and head in one path
const arrow = (x0, x1, y) => `M ${x0} ${y} L ${x1} ${y} M ${x1 - 2.5} ${y - 2.5} L ${x1} ${y} L ${x1 - 2.5} ${y + 2.5}`;

export default registerMorpCon(defineMorpCon({
  name: 'bandwidth',
  title: 'Bandwidth',
  category: 'networks',
  tier: 'paid',
  tags: ['bandwidth', 'throughput', 'capacity', 'traffic', 'data', 'pipe'],
  states: ['low', 'high'],
  duration: 560,
  parts: {
    top: { d: line(3, 7.5, 21, 7.5), high: { d: line(3, 3.5, 21, 3.5) } },
    bottom: { d: line(3, 16.5, 21, 16.5), high: { d: line(3, 20.5, 21, 20.5) } },
    a1: { d: arrow(7, 17, 12), high: { d: arrow(4.5, 14.5, 8.5) } },
    a2: { d: arrow(7, 17, 12), opacity: 0, high: { d: arrow(9.5, 19.5, 15.5), opacity: 1 } },
  },
  loops: {
    // the two arrows stream right, out of step
    high: (t) => ({
      a1: { x: 1.2 * Math.sin((t / 700) * Math.PI * 2) },
      a2: { x: 1.2 * Math.sin((t / 700 + 0.5) * Math.PI * 2) },
    }),
  },
  transitions: {
    'low>high': {
      top: { span: 0.6, ease: 'outBack' }, bottom: { span: 0.6, ease: 'outBack' },
      a1: { delay: 0.2, span: 0.7 }, a2: { delay: 0.25, span: 0.75, ease: 'out' },
    },
    'high>low': {
      a1: { span: 0.6 }, a2: { span: 0.55, ease: 'in' },
      top: { delay: 0.3, span: 0.7 }, bottom: { delay: 0.3, span: 0.7 },
    },
  },
}));
