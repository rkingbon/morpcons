/** @mc-source  SSD: idle ↔ writing — light runs from the connector end along the memory chips, which glow in turn while writing. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, rect } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'ssd',
  title: 'SSD',
  category: 'hardware',
  tier: 'paid',
  tags: ['ssd', 'nvme', 'solid state', 'storage', 'drive', 'fast'],
  states: ['idle', 'writing'],
  duration: 560,
  parts: {
    stick: { d: rect(2, 7.5, 20, 9, 1.5) },
    edge: { d: line(5, 7.5, 5, 16.5) },
    chipA: { d: rect(8.5, 10.5, 4, 3, 0.5), origin: [10.5, 12], writing: { fill: 1 } },
    chipB: { d: rect(15, 10.5, 4, 3, 0.5), origin: [17, 12], writing: { fill: 1 } },
  },
  transitions: {
    'idle>writing': { chipA: { delay: 0.1, span: 0.4, pop: 0.15 }, chipB: { delay: 0.45, span: 0.4, pop: 0.15 } },
    'writing>idle': { chipB: { span: 0.45 }, chipA: { delay: 0.25, span: 0.45 } },
  },
  loops: {
    writing: (t) => ({
      chipA: { opacity: 0.6 + 0.4 * Math.cos(t / 180) },
      chipB: { opacity: 0.6 + 0.4 * Math.cos(t / 180 - 1.6) },
    }),
  },
}));
