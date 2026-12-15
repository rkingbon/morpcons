/** @mc-source  Cuckoo Clock: idle ↔ cuckoo — the little door under the roof flaps open and the bird pops out, bobbing as it calls. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, poly, polygon, rect } from '../shapes.js';

const D = [12, 11.3];
const bird = { origin: D, opacity: 0, scale: 0.2, cuckoo: { opacity: 1, scale: 1 } };

export default registerMorpCon(defineMorpCon({
  name: 'cuckoo-clock',
  title: 'Cuckoo Clock',
  category: 'time',
  tier: 'paid',
  tags: ['cuckoo', 'clock', 'hourly', 'chime', 'vintage'],
  states: ['idle', 'cuckoo'],
  duration: 600,
  parts: {
    roof: { d: poly([2.5, 9], [12, 2.5], [21.5, 9]) },
    body: { d: rect(5, 8, 14, 13, 1.5) },
    hole: { d: rect(10.5, 9.8, 3, 3, 0.5) },
    door: { d: rect(10.5, 9.8, 3, 3, 0.5), cuckoo: { d: rect(8.5, 10.1, 1.6, 2.4, 0.5) } },
    face: { d: circle(12, 16.8, 2.8) },
    hand: { d: poly([12, 15.2], [12, 16.8], [13.3, 17.6]) },
    head: { d: circle(12, 11.3, 1.3), fill: 1, ...bird },
    beak: { d: polygon([13.2, 10.7], [16.6, 11.3], [13.2, 11.9]), fill: 1, ...bird },
  },
  loops: {
    cuckoo: (t) => {
      const s = 1 + 0.12 * Math.max(0, Math.sin(t / 140));
      return { head: { scale: s }, beak: { scale: s } };
    },
  },
  timing: {
    door: { span: 0.45, ease: 'out' },
    head: { delay: 0.3, span: 0.7, ease: 'outBack' },
    beak: { delay: 0.35, span: 0.65, ease: 'outBack' },
  },
  transitions: {
    'cuckoo>idle': { head: { delay: 0, span: 0.45, ease: 'in' }, beak: { delay: 0, span: 0.45, ease: 'in' }, door: { delay: 0.45, span: 0.55, ease: 'outBack' } },
  },
}));
