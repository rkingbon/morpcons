/** @mc-source  Bank: idle ↔ connected — the columns rise one after another and a check pops into the pediment. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, poly, polygon } from '../shapes.js';

const cols = [6, 10, 14, 18];

export default registerMorpCon(defineMorpCon({
  name: 'bank',
  title: 'Bank',
  category: 'money',
  tier: 'free',
  tags: ['bank', 'banking', 'account', 'finance', 'institution'],
  states: ['idle', 'connected'],
  duration: 600,
  parts: {
    roof: { d: polygon([3, 9.5], [12, 2.5], [21, 9.5]) },
    base: { d: line(3, 20.5, 21, 20.5) },
    ...Object.fromEntries(cols.map((x, i) => [`c${i}`, { d: line(x, 12.5, x, 17.5) }])),
    dot: { d: circle(12, 6.8, 1), fill: 1, origin: [12, 6.8], connected: { scale: 0, opacity: 0 } },
    check: { d: poly([10, 6.9], [11.4, 8.2], [14, 5.6]), draw: 0, connected: { draw: 1 } },
  },
  transitions: {
    'idle>connected': {
      ...Object.fromEntries(cols.map((x, i) => [`c${i}`, { delay: i * 0.1, span: 0.45, hop: 1.5 }])),
      dot: { span: 0.3 },
      check: { delay: 0.45, span: 0.55, ease: 'out', pop: 0.25 },
    },
    'connected>idle': { check: { span: 0.4 }, dot: { delay: 0.35, span: 0.65, ease: 'outBack' } },
  },
}));
