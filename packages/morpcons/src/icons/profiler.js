/** @mc-source  Profiler: idle ↔ profiling — flame-graph bars grow wider frame by frame from the bottom up. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { rect } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'profiler',
  title: 'Profiler',
  category: 'developer',
  tier: 'paid',
  tags: ['profiler', 'performance', 'flame graph', 'cpu', 'trace', 'optimize'],
  states: ['idle', 'profiling'],
  duration: 560,
  parts: {
    base: { d: rect(3, 18, 18, 3, 1) },
    mid: { d: rect(3, 10.5, 9, 3, 1), profiling: { d: rect(3, 10.5, 14, 3, 1) } },
    top: { d: rect(3, 3, 4, 3, 1), origin: [8, 4.5], profiling: { d: rect(5, 3, 8, 3, 1) } },
  },
  loops: {
    profiling: (t) => ({ top: { opacity: 0.7 + 0.3 * Math.cos((t / 1100) * Math.PI * 2) } }),
  },
  transitions: {
    'idle>profiling': { base: { pop: 0.08, span: 0.4 }, mid: { delay: 0.15, span: 0.6, ease: 'outBack' }, top: { delay: 0.35, span: 0.65, ease: 'outBack' } },
    'profiling>idle': { top: { span: 0.6 }, mid: { delay: 0.25, span: 0.75 } },
  },
}));
