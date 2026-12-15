/** @mc-source  Scanner: idle ↔ scanning — the lid lifts on its hinge and a light bar sweeps across the glass. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, rect } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'scanner',
  title: 'Scanner',
  category: 'hardware',
  tier: 'paid',
  tags: ['scanner', 'flatbed', 'scan document', 'digitize', 'copy', 'office'],
  states: ['idle', 'scanning'],
  duration: 560,
  parts: {
    lid: { d: line(3, 9, 21, 9), origin: [3, 9], scanning: { rotate: -14 } },
    base: { d: rect(2, 12, 20, 8.5, 2) },
    light: { d: line(6, 14.5, 6, 18), scanning: { d: line(10, 14.5, 10, 18) } },
  },
  transitions: {
    'idle>scanning': { lid: { span: 0.6, ease: 'outBack' }, light: { delay: 0.35, span: 0.65 } },
    'scanning>idle': { light: { span: 0.6 }, lid: { delay: 0.3, span: 0.7, ease: 'out' } },
  },
  loops: {
    scanning: (t) => ({ light: { x: 3.5 - 3.5 * Math.cos(t / 450) } }),
  },
}));
