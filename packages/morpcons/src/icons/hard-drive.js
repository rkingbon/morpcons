/** @mc-source  Hard Drive: idle ↔ reading — the arm swings off its rest onto the platter and sweeps while reading. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, rect } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'hard-drive',
  title: 'Hard Drive',
  category: 'hardware',
  tier: 'free',
  tags: ['hard drive', 'hdd', 'disk', 'storage', 'drive', 'data'],
  states: ['idle', 'reading'],
  duration: 560,
  parts: {
    case: { d: rect(3, 2, 18, 20, 2.5) },
    platter: { d: circle(10.5, 9.5, 4) },
    hub: { d: circle(10.5, 9.5, 0.5), fill: 1 },
    pivot: { d: circle(17.5, 18, 1.25) },
    arm: { d: line(17.5, 15.75, 17.5, 6.5), origin: [17.5, 18], reading: { rotate: -32 } },
  },
  transitions: {
    'idle>reading': { arm: { span: 0.85, ease: 'outBack' }, platter: { delay: 0.6, span: 0.4, pop: 0.04 } },
    'reading>idle': { arm: { span: 0.85, ease: 'inOut' } },
  },
  loops: {
    reading: (t) => ({ arm: { rotate: 7 * Math.sin(t / 320) } }),
  },
}));
