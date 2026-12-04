/** @mc-source  Laser: off ↔ on — a faint dotted path becomes a solid beam from the nozzle, ending in a spark. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, rect, sparkle } from '../shapes.js';

const path = (a, b, c, d) => `M ${a} 12 L ${b} 12 M ${c} 12 L ${d} 12`;

export default registerMorpCon(defineMorpCon({
  name: 'laser',
  title: 'Laser',
  category: 'lab',
  tier: 'paid',
  tags: ['laser', 'beam', 'light', 'optics', 'pointer'],
  states: ['off', 'on'],
  duration: 480,
  parts: {
    emitter: { d: rect(2.5, 8.5, 8.5, 7, 2) },
    nozzle: { d: line(11, 12, 13, 12) },
    beam: { d: path(15.5, 15.5, 18, 18), opacity: 0.35, on: { d: path(15.5, 17, 17, 18.5), opacity: 1 } },
    hit: { d: sparkle(20.5, 12, 1.9, 0.6), origin: [20.5, 12], fill: 1, opacity: 0, scale: 0.3, on: { opacity: 1, scale: 1 } },
  },
  loops: {
    on: (t) => ({ hit: { scale: 1 + 0.15 * Math.sin(t / 110), opacity: 0.9 + 0.1 * Math.sin(t / 70) } }),
  },
  transitions: {
    'off>on': { beam: { span: 0.55, ease: 'out' }, hit: { delay: 0.45, span: 0.55, ease: 'outBack' } },
    'on>off': { hit: { span: 0.4 }, beam: { delay: 0.2, span: 0.6, ease: 'in' } },
  },
}));
